// 简化元素获取，添加类型校验
const elements = {
    targetCount: document.getElementById('targetCount'),
    minDelay: document.getElementById('minDelay'),
    maxDelay: document.getElementById('maxDelay'),
    statusText: document.getElementById('statusText'),
    startBtn: document.getElementById('startBtn'),
    stopBtn: document.getElementById('stopBtn'),
    resumeBtn: document.getElementById('resumeBtn')
};

// 初始化弹窗
async function initPopup() {
    try {
        const data = await chrome.storage.local.get([
            'currentCount', 'targetCount', 'minDelay', 'maxDelay',
            'isRunning', 'isPaused'
        ]);

        // 填充表单值（带默认值）
        elements.targetCount.value = data.targetCount || 30;
        elements.minDelay.value = data.minDelay || 15;
        elements.maxDelay.value = data.maxDelay || 30;

        // 更新UI状态
        updateUI(
            Number(data.currentCount) || 0,
            Number(data.targetCount) || 30,
            !!data.isRunning,
            !!data.isPaused
        );
    } catch (error) {
        console.error('初始化弹窗失败:', error);
        elements.statusText.textContent = '初始化失败，请刷新扩展';
    }
}

/**
 * 更新弹窗UI状态
 * @param {number} curr - 当前计数
 * @param {number} total - 目标计数
 * @param {boolean} running - 是否运行中
 * @param {boolean} paused - 是否暂停
 */
function updateUI(curr, total, running, paused) {
    // 更新状态文本
    if (paused) {
        elements.statusText.textContent = `已暂停 | 今日已搜：${curr} / ${total}`;
    } else if (running) {
        elements.statusText.textContent = `运行中 | 今日已搜：${curr} / ${total}`;
    } else {
        elements.statusText.textContent = `未运行 | 今日已搜：${curr} / ${total}`;
    }

    // 控制按钮显示
    elements.startBtn.style.display = (!running && !paused) ? 'block' : 'none';
    elements.stopBtn.style.display = (running && !paused) ? 'block' : 'none';
    elements.resumeBtn.style.display = paused ? 'block' : 'none';
}

// 开始任务按钮点击事件
elements.startBtn.onclick = async () => {
    try {
        // 验证输入合法性
        const targetCount = Math.max(1, parseInt(elements.targetCount.value) || 30);
        const minDelay = Math.max(5, parseInt(elements.minDelay.value) || 15);
        const maxDelay = Math.max(minDelay, parseInt(elements.maxDelay.value) || 30);

        // 存储任务配置
        const taskConfig = {
            targetCount,
            minDelay,
            maxDelay,
            currentCount: 0,
            isRunning: true,
            isPaused: false
        };
        await chrome.storage.local.set(taskConfig);

        // 通知后台开始任务
        await chrome.runtime.sendMessage({ type: 'startTask' });

        // 更新UI
        updateUI(0, targetCount, true, false);
    } catch (error) {
        console.error('开始任务失败:', error);
        elements.statusText.textContent = '开始失败：' + error.message;
    }
};

// 停止任务按钮点击事件
elements.stopBtn.onclick = async () => {
    try {
        // 通知后台停止任务
        await chrome.runtime.sendMessage({ type: 'stopTask' });

        // 重置UI
        const data = await chrome.storage.local.get(['currentCount', 'targetCount']);
        updateUI(
            Number(data.currentCount) || 0,
            Number(data.targetCount) || 30,
            false,
            false
        );
    } catch (error) {
        console.error('停止任务失败:', error);
        elements.statusText.textContent = '停止失败：' + error.message;
    }
};

// 恢复任务按钮点击事件
elements.resumeBtn.onclick = async () => {
    try {
        // 重置暂停状态
        await chrome.storage.local.set({ isPaused: false });

        // 通知后台恢复任务
        await chrome.runtime.sendMessage({ type: 'resumeTask' });

        // 更新UI（从存储获取最新计数）
        const data = await chrome.storage.local.get(['currentCount', 'targetCount']);
        updateUI(
            Number(data.currentCount) || 0,
            Number(data.targetCount) || 30,
            true,
            false
        );
    } catch (error) {
        console.error('恢复任务失败:', error);
        elements.statusText.textContent = '恢复失败：' + error.message;
    }
};

// 监听来自后台的消息
chrome.runtime.onMessage.addListener((msg) => {
    try {
        switch (msg.type) {
            case 'updateCount':
                updateUI(
                    Number(msg.currentCount) || 0,
                    Number(msg.targetCount) || 30,
                    true,
                    false
                );
                break;
            case 'showPaused':
                // 验证码触发的暂停
                chrome.storage.local.get(['currentCount', 'targetCount']).then(data => {
                    updateUI(
                        Number(data.currentCount) || 0,
                        Number(data.targetCount) || 30,
                        true,
                        true
                    );
                });
                break;
            case 'taskComplete':
                // 任务完成
                updateUI(
                    Number(msg.currentCount) || 0,
                    Number(msg.targetCount) || 30,
                    false,
                    false
                );
                elements.statusText.textContent = `任务完成 | 总计搜索：${msg.currentCount} / ${msg.targetCount}`;
                break;
        }
    } catch (error) {
        console.error('处理后台消息失败:', error);
    }
});

// 初始化弹窗
initPopup();