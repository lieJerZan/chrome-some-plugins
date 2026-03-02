// background.js - 动态UA切换插件（基于路径匹配）

// 规则配置
const RULES = [
  {
    id: 1,
    path: '/v4/course/alive/l_',
    ua: 'Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Mobile Safari/537.36',
    description: '移动端UA',
    matchMode: 'path', // 只匹配包含该路径的请求
  },
  {
    id: 2,
    path: '/p/t/free/v1/basic-platform/h5_basic/login/auth',
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36',
    description: 'PC端UA',
    matchMode: 'global', // 匹配所有请求（全局模式）
  },
];

// 正则转义
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 更新declarativeNetRequest规则
async function setupRules() {
  const rules = RULES.map(config => ({
    id: config.id,
    priority: 1,
    action: {
      type: 'modifyHeaders',
      requestHeaders: [{
        header: 'User-Agent',
        operation: 'set',
        value: config.ua
      }]
    },
    condition: {
      // regexFilter 匹配包含指定路径的URL
      regexFilter: `^https?://[^/]+.*${escapeRegex(config.path)}.*`,
      resourceTypes: [
        'main_frame',        // 主页面
        'sub_frame',         // iframe
        'stylesheet',        // CSS
        'script',            // JavaScript
        'image',             // 图片
        'font',              // 字体
        'object',            // 对象
        'xmlhttprequest',    // XHR/fetch
        'ping',              // ping
        'csp_report',        // CSP报告
        'media',             // 媒体
        'websocket',         // WebSocket
        'webtransport',      // WebTransport
        'webbundle',         // WebBundle
        'other'              // 其他
      ]
    }
  }));

  // 更新规则
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: RULES.map(c => c.id),  // 移除所有旧规则
    addRules: rules                           // 添加新规则
  });

  console.log('✅ 规则已设置：');
  RULES.forEach(c => {
    console.log(`   - ${c.description}: 包含 ${c.path} 的请求`);
  });
}

// 插件启动时初始化
chrome.runtime.onInstalled.addListener(async () => {
  await setupRules();
  console.log('🚀 插件初始化完成');
  console.log('📋 规则: 路径匹配 - 移动端UA，PC端UA（按需激活）');
});

// Service Worker 启动时也重新设置（确保规则存在）
chrome.runtime.onStartup.addListener(async () => {
  await setupRules();
});

// 调试函数
function debugState() {
  chrome.declarativeNetRequest.getDynamicRules((rules) => {
    console.log(
      '📊 当前规则:',
      rules.map((r) => ({
        id: r.id,
        condition: r.condition.regexFilter,
      })),
    );
  });
}

self.debugState = debugState;
