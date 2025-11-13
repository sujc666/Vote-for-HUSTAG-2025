# Vote for HUSTAG 2025

## 项目简介
Vote for HUSTAG 2025 是一个基于微信小程序和微信云开发的投票系统，旨在为华中科技大学学生社团相关评选活动提供便捷的线上投票与数据管理解决方案。

## 技术栈
- **前端**：微信小程序（WXML, WXSS, JavaScript）
- **后端**：微信云开发（云函数、云数据库、云存储）
- **服务端逻辑**：Node.js（`wx-server-sdk`）
- **数据导出**：`node-xlsx` 库（用于Excel格式数据导出）

## 项目结构
```
.
├── cloudfunctions/          # 云函数目录
│   ├── excel/               # 数据导出Excel云函数
│   │   ├── index.js         # 云函数逻辑
│   │   ├── package.json     # 依赖配置
│   ├── cloudFunction/       # 通用云函数
│   └── getUsers/            # 用户相关云函数
├── miniprogram/             # 小程序前端目录
│   ├── pages/               # 页面目录
│   │   ├── home/            # 首页
│   │   ├── vote/            # 投票页
│   │   ├── index/           # 介绍页
│   │   └── logs/            # 日志页
│   ├── image/               # 图片资源目录
│   ├── app.js               # 应用入口逻辑
│   ├── app.json             # 应用配置
│   └── app.wxss             # 全局样式
├── project.config.json      # 项目配置
└── sitemap.json             # 小程序页面路径配置
```

## 功能特点
1. 提供直观的投票界面，支持用户便捷参与投票
2. 基于微信云开发，无需自建服务器，快速部署
3. 实现投票数据的云端存储与管理
4. 支持将投票数据导出为Excel格式，方便统计分析
5. 集成用户信息获取功能，确保投票身份的真实性

## 快速开始
1. 克隆本仓库到本地
   ```bash
   git clone <仓库地址>
   ```
2. 使用微信开发者工具打开项目
3. 在 `app.js` 和 `cloudfunctions/excel/index.js` 中替换为你的云环境ID
4. 部署云函数（`excel`、`cloudFunction`、`getUsers`）到微信云开发环境
5. 运行小程序即可开始使用

## 注意事项
- 确保已开通微信云开发服务
- 项目依赖的 `wx-server-sdk` 和 `node-xlsx` 会通过npm自动安装，无需额外配置
- 开发过程中请遵守微信小程序开发规范及相关法律法规

## 许可证
本项目采用 [ISC许可证](LICENSE) 进行许可。
