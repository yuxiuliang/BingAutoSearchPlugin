// 改用常量命名规范，且封装到模块作用域避免全局污染
const SEARCH_KEYWORDS = [
    // 生活类
    "早餐吃什么", "家常菜做法", "洗衣机清洗方法", "冰箱除味技巧", "如何煮米饭",
    "拖地小妙招", "衣服去油渍方法", "快速解冻肉类", "切洋葱不流泪技巧", "保温杯清洗",
    "厨房收纳技巧", "卫生间除臭方法", "皮鞋保养方法", "毛衣缩水恢复", "煮鸡蛋不裂",
    "快速剥蒜技巧", "微波炉使用禁忌", "不粘锅保养", "筷子消毒方法", "砧板除霉",
    // 天气类
    "今日天气", "未来一周天气预报", "暴雨预警等级", "空气质量指数含义", "台风路径查询",
    "高温预警应对", "雾霾防护措施", "降雪量等级", "湿度多少合适", "紫外线强度等级",
    "寒潮预警信号", "沙尘暴防护", "雷阵雨注意事项", "霜冻对农作物影响", "风向图标含义",
    "体感温度和实际温度区别", "降雨量计算", "雾和霾的区别", "冰雹形成原因", "龙卷风防范",
    // 科技类
    "手机卡顿怎么办", "微信隐藏功能", "充电宝正确使用", "蓝牙耳机连接问题", "电脑清灰教程",
    "U盘数据恢复", "手机电池保养", "WiFi信号增强", "二维码生成方法", "截图快捷键",
    "PDF转Word工具", "手机拍照技巧", "短视频剪辑软件", "云盘扩容方法", "智能手表使用",
    "路由器重置步骤", "打印机卡纸解决", "笔记本续航提升", "APP闪退解决", "蓝牙音箱配对",
    // 旅游类
    "国内小众旅游景点", "旅游攻略模板", "酒店预订技巧", "机票低价购买", "行李箱收纳",
    "旅游保险推荐", "景区预约流程", "自驾游路线规划", "高铁退票规则", "护照办理流程",
    "签证材料清单", "旅游拍照姿势", "当地美食推荐", "景区避坑指南", "旅行必备物品",
    "长途坐车神器", "外币兑换技巧", "机场免税店攻略", "民宿预订注意", "旅游预算规划",
    // 健康类
    "每日饮水量标准", "正确刷牙方法", "颈椎放松操", "熬夜后恢复", "早餐营养搭配",
    "缓解眼疲劳方法", "泡脚最佳时间", "运动后拉伸", "便秘改善方法", "失眠调理技巧",
    "办公室健身动作", "补钙食物推荐", "维生素C来源", "减脂餐搭配", "控糖饮食原则",
    "缓解头痛小妙招", "防晒正确步骤", "皮肤补水方法", "口腔溃疡解决", "手脚冰凉调理",
    // 学习类
    "高效记忆方法", "读书笔记模板", "时间管理技巧", "专注力提升", "错题本使用",
    "四六级备考", "考研规划", "英语口语练习", "编程入门教程", "练字方法",
    "思维导图制作", "快速阅读技巧", "背诵古诗技巧", "数学公式记忆", "英语单词速记",
    "写作素材积累", "听力训练方法", "考试减压技巧", "网课学习效率", "笔记整理方法",
    // 娱乐类
    "热门电影推荐", "好听的歌曲", "综艺节目排行", "短视频热门BGM", "游戏攻略",
    "追剧日历", "动漫推荐", "相声小品合集", "KTV必点歌曲", "解压小游戏",
    "网红打卡地", "手工DIY教程", "拼图技巧", "桌游推荐", "露营装备清单",
    "钓鱼技巧", "养花教程", "宠物喂养指南", "多肉植物养护", "猫咪驱虫方法",
    // 出行类
    "打车省钱技巧", "公交换乘查询", "地铁购票流程", "共享单车规则", "停车场找车技巧",
    "汽车省油方法", "胎压正常范围", "驾驶证换证流程", "违章查询方法", "代驾使用注意",
    "电动车充电安全", "高速免费时间", "加油站优惠", "车辆年检流程", "车险购买攻略",
    "租车手续办理", "代泊车注意事项", "汽车应急工具", "爆胎处理方法", "车内除味",
    // 理财类
    "零钱理财推荐", "基金入门知识", "银行存款利率", "信用卡还款技巧", "花呗分期费率",
    "省钱小技巧", "记账软件推荐", "医保报销流程", "社保缴费查询", "公积金提取",
    "年终奖理财", "小额投资方式", "避免消费陷阱", "优惠券领取", "网购比价技巧",
    // 教育类
    "幼儿园入园准备", "小学辅导方法", "亲子互动游戏", "家庭教育技巧", "兴趣班选择",
    "儿童护眼方法", "作业辅导技巧", "亲子阅读推荐", "儿童安全常识", "幼小衔接准备",
    "中考备考规划", "高考志愿填报", "职业教育选择", "成人学历提升", "技能培训推荐",
    // 其他通用类
    "2026年节假日安排", "生肖运势查询", "周公解梦", "成语接龙大全", "绕口令练习",
    "脑筋急转弯", "谜语大全", "歇后语大全", "对联大全", "祝福语模板",
    "红包金额寓意", "生日祝福语", "道歉话术", "感谢语大全", "面试常见问题",
    "职场沟通技巧", "简历制作模板", "辞职报告模板", "年终奖谈判", "加班补偿规定",
    "五险一金解释", "劳动合同注意", "试用期规定", "年假计算方法", "调休规则"
];

const ALARM_NAME = 'bingAutoSearchNext';
const DISPATCH_TIMEOUT_ALARM = 'bingAutoSearchDispatchTimeout';
const SEARCH_DISPATCH_TIMEOUT_MS = 20000;

// 用对象管理定时器，避免覆盖，增加是否运行的标记
const taskManager = {
    timerId: null,
    lastKeyword: "", // 移到对象内，避免全局污染
    isTaskActive: false // 标记任务是否真正在运行
};

// 监听来自弹窗/内容脚本的消息
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    // 立即返回true，确保异步响应不中断
    const responseWrapper = async () => {
        try {
            if (msg.type === 'startTask' || msg.type === 'resumeTask') {
                // 启动/恢复任务时，先标记为运行中
                await chrome.storage.local.set({
                    isRunning: true,
                    isPaused: false
                });
                taskManager.isTaskActive = false;
                await runNextStep();
                sendResponse({ status: 'success', message: '任务已启动/恢复' });
            } else if (msg.type === 'stopTask') {
                // 停止任务，清空所有状态
                await chrome.alarms.clear(ALARM_NAME);
                await chrome.alarms.clear(DISPATCH_TIMEOUT_ALARM);
                taskManager.timerId = null;
                taskManager.isTaskActive = false;
                taskManager.lastKeyword = "";
                await chrome.storage.local.set({
                    isRunning: false,
                    isPaused: false,
                    currentCount: 0
                });
                sendResponse({ status: 'success', message: '任务已停止' });
            } else if (msg.type === 'pauseTask') {
                // 处理验证码触发的暂停
                await chrome.alarms.clear(ALARM_NAME);
                await chrome.alarms.clear(DISPATCH_TIMEOUT_ALARM);
                taskManager.isTaskActive = false;
                await chrome.storage.local.set({ isPaused: true });
                sendResponse({ status: 'paused', message: '任务已暂停' });
            } else if (msg.type === 'askNextSearch') {
                // 内容脚本询问是否继续搜索
                await handleAskNext(sendResponse);
            } else if (msg.type === 'searchDispatched') {
                const result = await handleUpdateCount();
                sendResponse({ status: 'updated', data: result });
            } else if (msg.type === 'searchFailed') {
                // 内容脚本反馈搜索失败，重置状态后继续调度
                await chrome.alarms.clear(DISPATCH_TIMEOUT_ALARM);
                taskManager.isTaskActive = false;
                await runNextStep();
                sendResponse({ status: 'reset', message: '已重置任务状态' });
            } else if (msg.type === 'updateCount') {
                const result = await handleUpdateCount();
                sendResponse({ status: 'updated', data: result });
            } else {
                sendResponse({ status: 'unknown', message: '未知消息类型' });
            }
        } catch (error) {
            console.error('消息处理失败:', error);
            sendResponse({
                status: 'error',
                message: error.message,
                stack: error.stack?.substring(0, 200) // 截断堆栈，避免过长
            });
        }
    };

    // 执行异步处理，确保返回true保持连接
    responseWrapper();
    return true;
});

/**
 * 处理内容脚本的“是否继续搜索”询问
 */
async function handleAskNext(sendResponse) {
    try {
        const data = await chrome.storage.local.get([
            'isRunning', 'isPaused', 'currentCount', 'targetCount'
        ]);

        // 严格的默认值兜底
        const isRunning = !!data.isRunning;
        const isPaused = !!data.isPaused;
        const currentCount = Math.max(0, Number(data.currentCount) || 0);
        const targetCount = Math.max(1, Number(data.targetCount) || 10); // 至少1次，避免0次任务

        console.log('后台任务状态:', { isRunning, isPaused, currentCount, targetCount });

        // 多重校验，确保任务合法运行
        const canSearch = isRunning && !isPaused && !taskManager.isTaskActive
            && currentCount < targetCount && SEARCH_KEYWORDS.length > 0;

        if (canSearch) {
            const keyword = getUniqueRandomKeyword();
            taskManager.isTaskActive = true; // 标记为正在执行搜索
            chrome.alarms.create(DISPATCH_TIMEOUT_ALARM, { when: Date.now() + SEARCH_DISPATCH_TIMEOUT_MS });
            sendResponse({ shouldSearch: true, keyword });
        } else {
            sendResponse({
                shouldSearch: false,
                reason: !isRunning ? '任务未启动' :
                    isPaused ? '任务已暂停' :
                        taskManager.isTaskActive ? '任务执行中或冷却中' :
                            currentCount >= targetCount ? '任务已完成' : '无可用关键词'
            });
        }
    } catch (error) {
        console.error('处理搜索询问失败:', error);
        sendResponse({ shouldSearch: false, error: error.message });
    }
}

/**
 * 更新搜索计数并触发下一次任务
 */
async function handleUpdateCount() {
    await chrome.alarms.clear(DISPATCH_TIMEOUT_ALARM);
    const data = await chrome.storage.local.get([
        'currentCount', 'targetCount', 'minDelay', 'maxDelay'
    ]);

    const currentCount = Math.max(0, Number(data.currentCount) || 0);
    const targetCount = Math.max(1, Number(data.targetCount) || 10);
    const nextCount = currentCount + 1;

    // 更新存储的计数
    await chrome.storage.local.set({ currentCount: nextCount });
    taskManager.isTaskActive = false; // 标记当前搜索完成

    // 通知弹窗更新UI（优雅处理弹窗未打开的情况）
    try {
        await chrome.runtime.sendMessage({
            type: 'updateCount',
            currentCount: nextCount,
            targetCount: targetCount
        });
    } catch (e) {
        // 仅警告，不中断流程（弹窗未打开是正常场景）
        console.warn('通知弹窗更新计数失败（弹窗可能未打开）:', e.message);
    }

    // 未达到目标次数则继续
    if (nextCount < targetCount) {
        await runNextStep();
        return { currentCount: nextCount, targetCount, status: 'continuing' };
    } else {
        // 完成任务，重置状态
        await chrome.alarms.clear(ALARM_NAME);
        await chrome.alarms.clear(DISPATCH_TIMEOUT_ALARM);
        taskManager.timerId = null;
        taskManager.isTaskActive = false;
        taskManager.lastKeyword = "";
        await chrome.storage.local.set({ isRunning: false });

        // 通知弹窗任务完成（忽略错误）
        chrome.runtime.sendMessage({
            type: 'taskComplete',
            currentCount: nextCount,
            targetCount: targetCount
        }).catch(() => {});

        return { currentCount: nextCount, targetCount, status: 'completed' };
    }
}

/**
 * 执行下一次搜索的计时逻辑
 */
async function runNextStep() {
    // 先清空现有定时器/闹钟，避免重复
    await chrome.alarms.clear(ALARM_NAME);
    await chrome.alarms.clear(DISPATCH_TIMEOUT_ALARM);
    taskManager.timerId = null;

    // 校验任务状态，避免无效执行
    const { isRunning, isPaused } = await chrome.storage.local.get(['isRunning', 'isPaused']);
    if (!isRunning || isPaused) {
        console.log('任务未运行或已暂停，跳过计时');
        return;
    }

    const data = await chrome.storage.local.get(['minDelay', 'maxDelay']);

    // 进入冷却期，阻止过快触发搜索
    taskManager.isTaskActive = true;

    // 严格的延迟参数校验，避免非法值
    const minDelay = Math.max(10, Number(data.minDelay) || 15); // 最小10秒，降低风控风险
    const maxDelay = Math.max(minDelay, Number(data.maxDelay) || 30);
    const delay = Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

    console.log(`等待 ${delay} 秒后进行下一次搜索...`);

    // 使用 alarms，避免 MV3 service worker 休眠导致定时器失效
    chrome.alarms.create(ALARM_NAME, { when: Date.now() + delay * 1000 });
}

// 统一处理闹钟触发
chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm?.name === ALARM_NAME) {
        handleAlarmTrigger().catch(err => {
            console.error('闹钟触发处理失败:', err);
        });
    } else if (alarm?.name === DISPATCH_TIMEOUT_ALARM) {
        handleDispatchTimeout().catch(err => {
            console.error('派发超时处理失败:', err);
        });
    }
});

async function handleAlarmTrigger() {
    try {
        // 再次校验状态，避免闹钟触发时任务已停止
        const { isRunning: stillRunning, isPaused: stillPaused } = await chrome.storage.local.get(['isRunning', 'isPaused']);
        if (!stillRunning || stillPaused) {
            taskManager.isTaskActive = false;
            return;
        }

        // 冷却结束，允许内容脚本触发下一次搜索
        taskManager.isTaskActive = false;

        // 查找已打开的必应标签页
        const bingTabs = await chrome.tabs.query({ url: "*://www.bing.com/*" });

        if (bingTabs.length > 0) {
            // 优化：仅激活标签页，不强制刷新URL，降低风控
            await chrome.tabs.update(bingTabs[0].id, { active: true });
            // 向内容脚本发送唤醒信号（可选，失败则静默退化）
            await wakeupContentScript(bingTabs[0].id);
        } else {
            // 新建必应标签页
            const createdTab = await chrome.tabs.create({
                url: "https://www.bing.com",
                active: true
            });
            if (createdTab?.id) {
                await wakeupContentScript(createdTab.id);
            }
        }
    } catch (error) {
        console.error('打开/激活必应标签页失败:', error);
        // 失败后重试一次
        setTimeout(runNextStep, 5000);
    }
}

async function handleDispatchTimeout() {
    const { isRunning, isPaused } = await chrome.storage.local.get(['isRunning', 'isPaused']);
    if (!isRunning || isPaused) {
        taskManager.isTaskActive = false;
        return;
    }
    if (taskManager.isTaskActive) {
        console.warn('搜索派发超时，重置状态并继续调度');
        taskManager.isTaskActive = false;
        await runNextStep();
    }
}

/**
 * 尝试唤醒内容脚本（容错：页面未加载完成或未注入时，延迟重试一次）
 */
async function wakeupContentScript(tabId) {
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    const trySend = async () => {
        try {
            await chrome.tabs.sendMessage(tabId, { type: 'wakeupSearch' });
            return true;
        } catch (e) {
            return false;
        }
    };

    if (await trySend()) return;

    // 等待页面就绪后尝试注入内容脚本，再重试唤醒
    await waitForTabReady(tabId, delay);
    const injected = await ensureContentScript(tabId);
    if (injected) {
        await delay(300);
        if (await trySend()) return;
    }

    console.info('内容脚本未就绪，等待其自行启动');
}

async function waitForTabReady(tabId, delay) {
    for (let i = 0; i < 6; i++) {
        try {
            const tab = await chrome.tabs.get(tabId);
            if (tab?.status === 'complete') return;
        } catch (e) {
            return;
        }
        await delay(500);
    }
}

async function ensureContentScript(tabId) {
    try {
        await chrome.scripting.executeScript({
            target: { tabId },
            files: ['content.js']
        });
        return true;
    } catch (e) {
        console.warn('注入内容脚本失败:', e?.message || e);
        return false;
    }
}

/**
 * 获取不重复的随机关键词（增强鲁棒性）
 */
function getUniqueRandomKeyword() {
    // 空数组保护
    if (!Array.isArray(SEARCH_KEYWORDS) || SEARCH_KEYWORDS.length === 0) {
        console.error('关键词列表为空，使用默认值');
        return "日常小技巧";
    }

    if (SEARCH_KEYWORDS.length === 1) {
        return SEARCH_KEYWORDS[0];
    }

    let randomKeyword = SEARCH_KEYWORDS[Math.floor(Math.random() * SEARCH_KEYWORDS.length)];
    // 确保和上一次不同，最多重试5次
    let retry = 0;
    while (randomKeyword === taskManager.lastKeyword && retry < 5) {
        randomKeyword = SEARCH_KEYWORDS[Math.floor(Math.random() * SEARCH_KEYWORDS.length)];
        retry++;
    }

    taskManager.lastKeyword = randomKeyword;
    return randomKeyword;
}
