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

// 当前激活的全局规则（用于规则2）
let activeGlobalRule = null;

// 跟踪请求（用于200状态判断）
const pendingRequests = new Map();

// 正则转义
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 更新declarativeNetRequest规则
async function updateRules() {
  const rules = [];

  // 规则1：路径匹配模式
  rules.push({
    id: 1,
    priority: 2, // 更高优先级
    action: {
      type: 'modifyHeaders',
      requestHeaders: [
        {
          header: 'User-Agent',
          operation: 'set',
          value: RULES[0].ua,
        },
      ],
    },
    condition: {
      regexFilter: `^https?://[^/]+.*${escapeRegex(RULES[0].path)}.*`,
      resourceTypes: [
        'main_frame',
        'sub_frame',
        'stylesheet',
        'script',
        'image',
        'font',
        'object',
        'xmlhttprequest',
        'ping',
        'csp_report',
        'media',
        'websocket',
        'webtransport',
        'webbundle',
        'other',
      ],
    },
  });

  // 规则2：全局模式（只在激活时添加）
  if (activeGlobalRule) {
    rules.push({
      id: 2,
      priority: 1, // 较低优先级，这样路径匹配会覆盖全局匹配
      action: {
        type: 'modifyHeaders',
        requestHeaders: [
          {
            header: 'User-Agent',
            operation: 'set',
            value: RULES[1].ua,
          },
        ],
      },
      condition: {
        regexFilter: '^https?://.*',
        resourceTypes: [
          'main_frame',
          'sub_frame',
          'stylesheet',
          'script',
          'image',
          'font',
          'object',
          'xmlhttprequest',
          'ping',
          'csp_report',
          'media',
          'websocket',
          'webtransport',
          'webbundle',
          'other',
        ],
      },
    });
  }

  // 更新规则
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1, 2],
    addRules: rules,
  });

  console.log('✅ 规则已更新', activeGlobalRule ? '(全局模式激活)' : '');
}

// 启用全局规则（规则2）
async function enableGlobalRule() {
  activeGlobalRule = RULES[1];
  await updateRules();
  console.log(`✅ 全局规则已启用: ${RULES[1].description}`);
}

// 禁用全局规则
async function disableGlobalRule() {
  activeGlobalRule = null;
  await updateRules();
  console.log('✅ 全局规则已禁用');
}

// 判断URL是否包含/course/alive/l_
function isCourseAlivePath(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.includes('/course/alive/l_');
  } catch (e) {
    return false;
  }
}

// 判断URL是否包含登录页路径
function isLoginAuthPath(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname.includes(
      '/p/t/free/v1/basic-platform/h5_basic/login/auth',
    );
  } catch (e) {
    return false;
  }
}

// 监听请求开始
chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (details.type !== 'main_frame') return;

    console.log('🌐 主框架请求:', {
      url: details.url,
      isAlivePath: isCourseAlivePath(details.url),
      isLoginPath: isLoginAuthPath(details.url),
    });

    // 如果是登录页路径，启用全局规则
    if (isLoginAuthPath(details.url)) {
      console.log('🎯 检测到登录页，启用全局PC端UA');
      enableGlobalRule();
    }

    // 记录/course/alive/l_请求，用于后续状态判断
    if (isCourseAlivePath(details.url)) {
      pendingRequests.set(details.requestId, {
        url: details.url,
        timestamp: Date.now(),
      });
    }
  },
  { urls: ['<all_urls>'] },
);

// 监听请求完成
chrome.webRequest.onCompleted.addListener(
  async (details) => {
    if (details.type !== 'main_frame') return;

    const requestInfo = pendingRequests.get(details.requestId);
    if (!requestInfo) return;

    console.log('📥 /course/alive/l_请求完成:', {
      url: details.url,
      statusCode: details.statusCode,
    });
    console.log('🎯 检测访问结束，禁用全局规则');
    await disableGlobalRule();

    pendingRequests.delete(details.requestId);
  },
  { urls: ['<all_urls>'] },
);

// 监听重定向
chrome.webRequest.onBeforeRedirect.addListener(
  (details) => {
    if (pendingRequests.has(details.requestId)) {
      console.log('🔄 /course/alive/l_重定向:', {
        from: details.url,
        to: details.redirectUrl,
        statusCode: details.statusCode,
      });
    }
  },
  { urls: ['<all_urls>'] },
);

// 插件启动时初始化
chrome.runtime.onInstalled.addListener(async () => {
  await updateRules();
  console.log('🚀 插件初始化完成');
  console.log('📋 规则1: 路径匹配 - 移动端UA');
  console.log('📋 规则2: 全局模式 - PC端UA（按需激活）');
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
    console.log('📊 全局规则激活:', activeGlobalRule ? '是' : '否');
    console.log('📊 待处理请求:', Array.from(pendingRequests.keys()));
  });
}

self.debugState = debugState;
