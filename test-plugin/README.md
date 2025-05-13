# 测试插件
## 目录
├── images
├── src
│   ├── background.js
│   ├── popup.html
│   └── popup.js
└── manifest.json

## manifest.json中的字段功能参考
{
  "name": "My Extension", // 插件名称，字符串类型
  "version": "1.0.0",  // 插件版本号，字符串类型
  "description": "This is my first extension.", // 插件描述，字符串类型
  "icons": {
    "16": "icon16.png",  // 16x16 像素的图标文件路径
    "32": "icon32.png",  // 32x32 像素的图标文件路径
    "48": "icon48.png",  // 48x48 像素的图标文件路径
    "128": "icon128.png" // 128x128 像素的图标文件路径
    16x16	浏览器工具栏小图标
    48x48	扩展管理页（chrome://extensions/）图标
    128x128	Chrome 应用商店图标
  },
  "action": {   // 浏览器动作，该字段用于定义当用户单击浏览器操作按钮时执行的操作
    "default_icon": "icon.png", // 默认图标的文件路径
    "default_title": "My Extension", // 鼠标指针悬停在浏览器操作按钮上显示的默认标题
    "default_popup": "popup.html" // 弹出窗口的 HTML 文件路径
  },
  "content_scripts": [ // 内容脚本，该字段定义了将应用于哪些网站，以及应用程序如何与网站交互
    {
      "matches": ["<all_urls>"], // 匹配的 URL，字符串数组。使用“*”通配符匹配所有 URL。
      "js": ["content.js"], // 要注入网页中的 JavaScript 文件列表
      "css": ["style.css"], // 要注入网页中的 CSS 文件列表
      "run_at": "document_idle" // 脚本何时运行。可选值有：document_start、document_end 和 document_idle。
    }
  ],
  "permissions": [ // 权限，该字段定义了插件需要访问的资源和功能，例如浏览器标签、存储、网络等等。
    "tabs", // 访问当前活动标签页
    "storage", // 访问扩展的本地存储
    "http://*/*" // 允许插件访问所有 http 协议的网站
  ],
  "background": { // 后台脚本，该字段在后台长时间运行的脚本，也称为持久化背景页
    "service_worker": "background.js" // 后台脚本文件列表
  },
  "options_page": "options.html", // 插件选项页面的 HTML 文件路径
  "manifest_version": 3 // manifest.json 文件版本号。必须设置为3。
}
