# DataPioneer 数据先锋大屏

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

帮助大家从 0 到 1 学习如何自己动手制作数据可视化大屏。

## 效果预览

![DataPioneer 数据先锋大屏](https://raw.githubusercontent.com/wzp1433/DataPioneer/master/public/screenshot.png)

## 技术栈

| 技术 | 说明 |
|------|------|
| React 18 + TypeScript | 核心框架 |
| Vite | 构建工具 |
| ECharts 5 | 图表可视化 |
| Zustand | 状态管理 |
| CSS Grid + transform:scale() | 大屏布局与自适应 |

## 快速启动

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 生产构建
npm run test       # 运行测试
```

## 项目结构

```
src/
├── adapters/      # Mock/API 一键切换 (VITE_DATA_SOURCE=mock|api)
├── services/      # 业务逻辑层
├── stores/        # Zustand 状态管理
├── hooks/         # 自定义 Hooks
├── components/    # 通用 UI 组件
├── charts/        # ECharts 图表组件
├── layouts/       # 大屏布局
├── pages/         # 大屏页面
├── types/         # TypeScript 类型
└── utils/         # Logger + 屏幕适配 + 格式化
```

## 核心特性

- **数据切换**: `.env` 中 `VITE_DATA_SOURCE=mock|api`，零代码侵入
- **时间联动**: 今日/本周/本月/本年切换，所有图表 + KPI 联动刷新
- **屏幕适配**: 1920×1080 设计稿，`transform: scale()` 等比缩放
- **暗色主题**: 深蓝黑底色 + 青色/紫色渐变

## 开源协议

MIT License
