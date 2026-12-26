# 闪回 BOSS 系统升级指引（PC 单屏版）

将 `闪回BOSS系统升级指引.pptx` 的 4 页内容重组为 PC 端单屏操作页，适合在电脑或大屏上直接打开，一屏完成阅读与操作。

## 访问地址

- Shanhs Docs 公开访问：<https://privatedocs.shs.ink/huangzhong/a_o3X6x9eF1Q7VDEB/5UjhYaY6GupUpT/>
- 公网评审站：<https://hbicon.github.io/flashback-boss-upgrade-guide/>
- GitHub 仓库：<https://github.com/HBicon/flashback-boss-upgrade-guide>
- 本地预览：<http://127.0.0.1:4173/>

## 内容结构

1. 安装 aTrust 安全客户端：支持系统、可直接点击跳转的安装地址与复制入口。
2. 登录 aTrust 并保持后台运行：短信验证码登录、后台最小化示意。
3. 访问渠道版 BOSS 管理后台：登录/登出访问规则、可点击跳转的渠道版地址与复制入口。
4. 底部登录帮助：如无法登录，请联系闪回区域同事。

## 本地预览

```bash
python3 -m http.server 4173
```

打开 <http://127.0.0.1:4173/>。

## 文件说明

- `index.html`：页面结构。
- `assets/guide.css`：PC 单屏布局、响应式降级与视觉样式。
- `assets/guide.js`：一键复制与复制反馈。
- `assets/shanhs-logo.webp`：从原 PPTX 提取并压缩的闪回科技标识。
- `assets/favicon.svg`：站点图标。

## 适配目标

- 1440×900、1366×768 等常见 PC 视口一屏展示。
- 低于 1100px 宽度时自动改为纵向滚动，保证小屏可读。
- 无外部 CDN、无第三方脚本、无网络字体。

## 内容边界

- 页面仅做原 PPTX 内容重组与交互增强，不新增升级规则、接口或权限能力。
- 页面中的 aTrust 安装地址与渠道版 BOSS 地址均保持 PPTX 原文。
- 页面不接入真实后台，不保存或上传任何用户数据。
