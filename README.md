# WarmApp UI

温暖系团队协作应用 Vue 3 前端，基于 **Vue 3 + Vite + Vue Router** 构建。

![Vue](https://img.shields.io/badge/Vue-3-42b883?style=flat-square&logo=vuedotjs)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build
```

## 功能页面

| 页面 | 路由 | 说明 |
|------|------|------|
| 登录 | `/login` | 邮箱 + 密码登录 |
| 注册 | `/register` | 新用户注册 |
| 忘记密码 | `/forgot-password` | 三步找回密码流程 |
| 欢迎页 | `/welcome` | 注册成功引导 |
| 概览 | `/dashboard` | 数据仪表盘 |
| 项目列表 | `/projects` | Grid / List 切换视图 |
| 团队 | `/team` | 成员管理与邀请 |
| 个人资料 | `/profile` | 头像、简介、技能 |
| 设置 | `/settings` | 账户、外观、危险操作 |
| 通知中心 | `/notifications` | 带分类与标为已读 |
| 404 | `/*` | 未找到页面 |

## 技术栈

- **Vue 3** — 渐进式前端框架（Composition API）
- **Vite 5** — 极速构建工具
- **Vue Router 4** — 官方路由管理
- **纯 CSS** — CSS 变量设计系统，无框架依赖

## 项目结构

```
src/
├── App.vue                    # 根组件，自动选择布局
├── main.js                    # 入口
├── router/index.js           # 路由配置
├── composables/
│   └── useAuth.js            # 登录状态管理
├── styles/
│   └── variables.css         # 全局 CSS 变量
├── components/layout/
│   ├── AppLayout.vue         # App 通用布局
│   ├── AuthLayout.vue        # 登录页布局
│   ├── AppSidebar.vue        # 统一侧边栏
│   └── AppHeader.vue         # 顶部栏
└── views/
    ├── Login.vue
    ├── Register.vue
    ├── ForgotPassword.vue
    ├── Welcome.vue
    ├── Dashboard.vue
    ├── Projects.vue
    ├── Team.vue
    ├── Profile.vue
    ├── Settings.vue
    ├── Notifications.vue
    └── NotFound.vue
```

## 设计系统

| 变量 | 值 | 用途 |
|------|-----|------|
| `--color-primary` | `#FB923C` | 主色·暖橙 |
| `--color-accent` | `#F43F5E` | 强调色·玫红 |
| `--color-success` | `#10B981` | 成功绿 |
| `--color-warning` | `#F59E0B` | 警告黄 |
| `--color-error` | `#EF4444` | 错误红 |
| `--radius-md` | `12px` | 标准圆角 |
| `--font-sans` | Plus Jakarta Sans | 字体 |

## License

MIT
