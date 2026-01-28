(function() {
    // 1. 增加上下文与定时器管理，避免残留调用
    let extensionContextValid = true; // 标记扩展上下文是否有效
    let retryTimerId = null; // 记录重试定时器ID，便于清除

    // 检查扩展上下文是否有效（核心：避免调用失效API）
    function isContextValid() {
        return typeof chrome !== 'undefined'
            && !!chrome.runtime
            && typeof chrome.runtime.sendMessage === 'function';
    }

    // 清除所有定时器，防止残留
    function clearAllTimers() {
        if (retryTimerId) {
            clearTimeout(retryTimerId);
            retryTimerId = null;
        }
    }

    // 页面离开时清理，避免触发不允许的 unload 事件
    const handlePageExit = () => {
        extensionContextValid = false;
        clearAllTimers();
    };
    window.addEventListener('pagehide', handlePageExit);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            // 页面被隐藏时仅暂停定时器，避免任务永久失效
            clearAllTimers();
            return;
        }
        if (document.visibilityState === 'visible' && isContextValid()) {
            extensionContextValid = true;
            scheduleRetry();
        }
    });

    // 初始校验上下文，无效则直接退出
    if (!isContextValid() || window.hasBingAssistantInjected || !window.location.href.includes('bing.com')) {
        extensionContextValid = false;
        return;
    }
    window.hasBingAssistantInjected = true;
    console.log("必应助手已激活");

    // 2. 增强搜索框/按钮选择器（保持不变）
    function getSearchElements() {
        const searchBox = document.querySelector('#sb_form_q')
            || document.querySelector('input[aria-label="Search"]')
            || document.querySelector('input[name="q"]');

        const searchBtn = document.querySelector('#sb_form_go')
            || document.querySelector('button[aria-label="Search"]')
            || document.querySelector('input[type="submit"]');

        return { searchBox, searchBtn };
    }

    // 3. 验证码检测（保持不变）
    function checkCaptcha() {
        const captchaSelectors = ['#captcha', '.captcha', '#challenge', '.sgc-verification'];
        for (const s of captchaSelectors) if (document.querySelector(s)) return true;
        const text = document.body.innerText.toLowerCase();
        return text.includes('验证') || text.includes('captcha');
    }

    // 4. 输入搜索词逻辑（保持不变）
    async function performSearch(keyword) {
        let { searchBox, searchBtn } = getSearchElements();
        let retryCount = 0;

        while ((!searchBox || !searchBtn) && retryCount < 3 && extensionContextValid) {
            await sleep(500);
            ({ searchBox, searchBtn } = getSearchElements());
            retryCount++;
        }

        if (!searchBox || !searchBtn || !extensionContextValid) {
            console.error('未找到搜索框/按钮，或上下文已失效');
            return false;
        }

        try {
            searchBox.value = '';
            searchBox.focus({ preventScroll: true });
            await sleep(300 + Math.random() * 500);

            for (let char of keyword) {
                if (!extensionContextValid) return false; // 中途上下文失效则终止
                searchBox.value += char;
                searchBox.dispatchEvent(new Event('input', { bubbles: true }));
                await sleep(50 + Math.random() * 100);
            }

            await sleep(1000 + Math.random() * 1000);
            await notifySearchDispatched();
            const searchForm = searchBox.form || document.querySelector('form[action*="bing.com/search"]');
            if (searchForm) {
                if (typeof searchForm.requestSubmit === 'function') {
                    searchForm.requestSubmit();
                } else {
                    searchForm.submit();
                }
            } else {
                // 兜底：触发回车搜索，避免点击可能触发 javascript: 链接
                searchBox.dispatchEvent(new KeyboardEvent('keydown', {
                    key: 'Enter',
                    code: 'Enter',
                    keyCode: 13,
                    which: 13,
                    bubbles: true
                }));
            }
            console.log(`已输入搜索词：${keyword}`);
            return true;
        } catch (e) {
            console.error('输入搜索词失败:', e);
            return false;
        }
    }

    async function notifySearchDispatched() {
        if (!isContextValid()) return;
        try {
            await chrome.runtime.sendMessage({ type: 'searchDispatched' });
        } catch (err) {
            console.warn('搜索派发通知失败:', err?.message || err);
        }
    }

    // 5. 睡眠函数（保持不变）
    function sleep(ms) {
        return new Promise(resolve => {
            // 上下文失效时直接resolve，避免等待
            if (!extensionContextValid) {
                resolve();
                return;
            }
            retryTimerId = setTimeout(resolve, ms);
        });
    }

    // 6. 【核心修复】任务检查逻辑（增加上下文校验+错误拦截）
    async function checkTaskStatus() {
        // 先检查上下文是否有效，无效则终止
        if (!extensionContextValid) {
            console.warn('扩展上下文已失效，终止任务检查');
            clearAllTimers();
            return;
        }

        // 验证码检测（上下文无效则不执行）
        if (checkCaptcha()) {
            try {
                await chrome.runtime.sendMessage({ type: 'pauseTask' });
            } catch (err) {
                handleContextError(err);
            }
            return;
        }

        try {
            // 调用扩展API前再次校验上下文
            if (!isContextValid()) {
                console.warn('扩展上下文不可用，停止任务检查');
                extensionContextValid = false;
                clearAllTimers();
                return;
            }

            // 通信逻辑（保持原有功能）
            const sendMessagePromise = chrome.runtime.sendMessage({ type: 'askNextSearch' })
                .catch(err => {
                    const errorMessage = err?.message || '';
                    if (errorMessage.includes('Extension context invalidated')) {
                        handleContextError(err);
                    }
                    return { shouldSearch: false, error: '通信失败' };
                });

            const response = await Promise.race([
                sendMessagePromise,
                sleep(3000).then(() => ({ shouldSearch: false, error: '通信超时' }))
            ]);

            if (!response) {
                console.warn('未获取到后台响应，重试');
                scheduleRetry();
                return;
            }

            if (response.error) {
                console.warn('后台通信异常:', response.error);
                scheduleRetry();
                return;
            }

            if (response.shouldSearch && response.keyword) {
                const success = await performSearch(response.keyword);
                if (!success) {
                    try {
                        await chrome.runtime.sendMessage({ type: 'searchFailed' });
                    } catch (err) {
                        handleContextError(err);
                    }
                }
                scheduleRetry();
            } else {
                scheduleRetry();
            }
        } catch (e) {
            console.error('任务检查失败:', e);
            // 若为上下文失效错误，终止重试；否则继续
            if (e.message.includes('Extension context invalidated')) {
                handleContextError(e);
            } else {
                scheduleRetry();
            }
        }
    }

    // 7. 【新增】重试调度（统一管理定时器，避免叠加）
    function scheduleRetry() {
        if (!extensionContextValid) return;
        // 先清除之前的定时器，避免叠加
        clearAllTimers();
        // 设置新的重试定时器
        retryTimerId = setTimeout(checkTaskStatus, 2000);
    }

    // 8. 【新增】上下文错误处理（标记失效+清除定时器）
    function handleContextError(err) {
        extensionContextValid = false;
        clearAllTimers();
        console.error('扩展上下文已失效，终止所有操作:', err);
        // 可选项：通知用户重新启动插件
        alert('⚠️ 必应助手上下文已失效，请重新打开插件或刷新页面！');
    }

    // 9. 启动任务检查（初始延迟1秒，确保页面渲染）
    scheduleRetry();

    // 10. 监听后台唤醒信号，确保页面切换后可继续执行
    chrome.runtime.onMessage.addListener((msg) => {
        if (msg?.type === 'wakeupSearch') {
            if (isContextValid()) {
                extensionContextValid = true;
                scheduleRetry();
            }
        }
    });
})();
