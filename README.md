# 微信小程序项目

基于微信原生框架的小程序项目。

## 项目结构

```
mini-app-test/
├── app.js                 # 小程序逻辑
├── app.json               # 小程序公共配置
├── app.wxss               # 小程序公共样式
├── project.config.json    # 项目配置
├── sitemap.json           # 站点地图配置
├── pages/                 # 页面目录
│   ├── index/             # 首页
│   └── logs/              # 启动日志页
└── utils/                 # 工具函数
    └── util.js
```

## 快速开始

1. **安装微信开发者工具**

   从 [微信开放文档](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html) 下载并安装微信开发者工具。

2. **导入项目**

   - 打开微信开发者工具
   - 选择「导入项目」或「+」新建项目
   - 选择本项目目录 `/Users/harvey/projects/mini-app-test`
   - 填入你的 AppID（测试可选用「测试号」）

3. **运行**

   点击工具栏的「编译」按钮，在模拟器中预览小程序。

## 配置说明

- `project.config.json` 中的 `appid` 当前为 `touristappid`（游客模式），正式开发请替换为你的小程序 AppID
- 可在 [微信公众平台](https://mp.weixin.qq.com/) 注册并获取 AppID
