# Chrome 插件集合

本项目收录了多个自用的 Chrome 浏览器插件，主要用于小鹅通平台的相关操作和测试。

## 目录结构

```
chrome-some-plugins/
├── test-plugin/                 # 测试插件（token 修改）
├── xiaoeSuperAdmin/             # 小鹅通管理员工具集
│   ├── setCookie/              # Cookie 设置插件
│   └── signInUAChange/         # UA 切换插件
└── README.md
```

## 插件列表

### 1. test-plugin - O 端 Token 修改插件

用于修改小鹅通 O 端 token 的测试插件。

**功能：**
- 修改小鹅通 O 端 token
- 支持通知提醒

**权限：**
- Cookies：读写 Cookie
- Tabs：访问标签页信息
- Storage：本地存储
- Notifications：系统通知

---

### 2. setCookie - Cookie 设置插件

用于设置小鹅通 laravel_session Cookie 的工具。

**功能：**
- 手动输入 laravel_session 值
- 设置到 `super.xiaoe-tech.com` 域名下
- 操作成功通知提醒

**使用场景：**
- 需要手动设置登录态时使用

**权限：**
- Cookies：设置 Cookie
- Notifications：操作通知

---

### 3. signInUAChange - UA 切换插件

根据访问路径动态切换 User-Agent 的插件，主要用于小鹅通 H5 登录场景。

**功能：**
- 访问 `/course/alive/l_` 路径时自动使用**移动端 UA**
- 访问 `/p/t/free/v1/basic-platform/h5_basic/login/auth` 路径时自动使用**PC 端 UA**
- 全局模式按需激活，避免影响其他页面

**内置规则：**

| 规则 | 匹配模式 | UA 类型 | 说明 |
|------|----------|--------|------|
| 1 | 路径匹配 | 移动端 UA | 匹配包含 `/course/alive/l_` 的请求 |
| 2 | 全局模式 | PC 端 UA | 检测到登录页时激活 |

**使用场景：**
- 小鹅通 H5 直播间访问
- 扫码登录界面自动切换

**权限：**
- declarativeNetRequest：修改请求头
- webRequest：监听网络请求
- scripting：脚本注入

## 安装方法

### 方式一：加载已解压的扩展程序（推荐开发使用）

1. 打开 Chrome 浏览器，访问 `chrome://extensions/`
2. 开启右上角的 **「开发者模式」**
3. 点击 **「加载已解压的扩展程序」**
4. 选择对应插件的文件夹（如 `test-plugin`、`setCookie`、`signInUAChange`）

### 方式二：安装 CRX 文件

部分插件提供了 `.crx` 文件，直接拖拽到 `chrome://extensions/` 页面即可安装。

## 使用方法

### test-plugin
1. 安装后点击浏览器工具栏的插件图标
2. 在弹出窗口中输入 token 值
3. 确认后即可设置

### setCookie
1. 安装后点击浏览器工具栏的插件图标
2. 在输入框中输入 laravel_session 的值
3. 点击「确认」按钮完成设置

### signInUAChange
1. 安装后自动生效，无需手动操作
2. 访问小鹅通相关页面时会自动切换 UA
3. 可在控制台查看 UA 切换日志

## 注意事项

- 所有插件仅适用于 `super.xiaoe-tech.com` 域名
- 部分插件需要特定权限才能正常工作
- 开发模式下安装的插件会在浏览器重启后保留，但建议定期备份

## manifest.json 字段参考

详见 [test-plugin/README.md](./test-plugin/README.md)

## 版本历史

- **v1.0** - 初始版本
  - 新增 test-plugin（O 端 token 修改）
  - 新增 setCookie（Cookie 设置）
  - 新增 signInUAChange（UA 动态切换）
