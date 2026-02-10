# Pip-Boy 3000

基于现代 Web 技术重构的经典 Fallout **Pip-Boy 3000**——包含 CRT 效果、STAT/INV/DATA/MAP/RADIO 标签页、系统诊断。

使用 [Better-Tech Stack](https://github.com/Anomalyco/create-better-stack) 构建，随后定制为 Pip-Boy 风格的系统监控和实用工具应用。

## 📋 目录

- [概览](#pip-boy-界面概览)
- [技术栈](#技术栈)
- [功能特性](#功能特性)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
- [界面与组件](#界面与组件)
- [资源文件](#资源文件)
- [API 路由](#api-路由)

---

## Pip-Boy 界面概览

### 主界面

- **CRT 屏幕**：扫描线、暗角、闪烁效果、绿色荧光文字和发光（`CrtScreen` 组件）。
- **标签页**：顶部导航栏包含 `STAT`、`INV`、`DATA`、`MAP`、`RADIO`（参见 `apps/web/src/components/pipboy/PipBoyLayout.tsx`）。

### 界面功能

- **STAT**（状态）：
  - Vault Boy 精灵图（通过 `public/pipboy/` 中的精灵图实现多种状态）。
  - 通过 `/api/sysinfo` 获取实时系统诊断信息（CPU、内存、电池、操作系统、运行时间）。
  - HP/AP/等级进度条和 S.P.E.C.I.A.L 风格属性。

- **INV**（物品）：
  - 使用 Zustand + `localStorage` 实现的本地任务/物品列表。
  - 重量/价值风格字段和 Pip-Boy 风格的列表 UI。

- **DATA**（数据）：
  - 系统日志查看。
  - 受 Fallout 终端启发的终端破解小游戏。
  - **AI 助手**：由 DeepSeek 驱动的终端风格聊天界面。
  - **路线规划**：3 条预设路线，带有动画 SVG 路径。

- **MAP**（地图）：
  - 交互式莫哈维荒原地图，包含 8 个地点。
  - 3 条预设路线，带有动画路径。
  - **新维加斯地标**：点击查看地标图像。

- **RADIO**（电台）：
  - 本地音频文件播放器。
  - 使用 Web Audio API 以 Pip-Boy 绿色渲染频谱可视化。

- **身份验证**：
  - RobCo Industries 风格的登录/注册页面。
  - 邮箱 + 密码身份验证。
  - 持久化会话。

- **启动与屏幕保护**：
  - Vault-Tec 风格的启动序列。
  - 空闲时的"烧屏"屏幕保护程序，带有漂移的琥珀色光晕。

---

## 技术栈

### 核心框架

- **TypeScript** - 提供类型安全和更好的开发体验
- **Next.js 16.1.6** - 全栈 React 框架（App Router）
- **React 19.2.3** - UI 库

### 样式

- **TailwindCSS 4.1.10** - 原子化 CSS
- **PostCSS** - 用于 Tailwind 编译

### UI 组件

- **shadcn/ui** - 可复用 UI 组件
- **lucide-react** - 图标库
- **Base UI** - 无头组件基元

### 动画

- **motion 12.34.0** - 生产级动画库

### 地图与交互

- **@panzoom/panzoom 4.6.1** - SVG 平移和缩放库

### 身份验证

- **Better-Auth** - 身份验证解决方案
- **邮箱与密码**：完整的身份验证流程

### 数据库

- **Drizzle ORM** - TypeScript 优先的 ORM
- **SQLite/Turso** - 数据库引擎

### AI 集成

- **@ai-sdk/deepseek 2.0.18** - AI SDK
- **@ai-sdk/react 3.0.3** - AI 的 React hooks
- **@ai-sdk/devtools 0.0.2** - AI 开发工具


### 音频

- **use-sound 5.0.0** - 音效
- **Web Audio API** - 频谱可视化

---

## 功能特性

### 核心功能

✅ **身份验证系统**

- RobCo Industries 主题的登录/注册页面
- 邮箱 + 密码身份验证
- 持久化会话
- 受保护的路由（重定向未认证用户）
- 身份验证页面的 CRT 效果

✅ **AI 聊天助手**

- DATA 标签页中的终端风格聊天界面
- 由 DeepSeek AI 驱动
- Vault-Tec/Robco 主题响应
- 使用 SessionStorage 保存聊天历史（页面重新加载后保留）
- 自然滚动的流式响应

✅ **交互式地图系统**

- 包含 8 个关键地点的莫哈维荒原地图
- 3 条带有动画 SVG 路径的预设路线
- 支持平移和缩放（拖动和滚轮）
- 带有弹出模态框的新维加斯地标
- 路线信息面板（距离、时间、难度）
- 点击地点查看详情
- 动画路径标记（循环点）

✅ **终端破解小游戏**

- 受 Fallout 终端启发的猜词小游戏
- ROBCO TERMLINK PROTOCOL 品牌
- 4 次破解密码的机会

✅ **实时系统诊断**

- CPU 使用率
- 内存使用率
- 电池状态
- 操作系统信息
- 运行时间统计

✅ **音频播放器**

- 本地文件上传支持
- 播放/暂停控制
- 实时频谱可视化
- Pip-Boy 绿色主题可视化器

✅ **物品管理**

- 添加/删除物品
- 重量/价值字段
- Pip-Boy 风格的列表 UI
- LocalStorage 持久化

✅ **电台播放器**

- 预设电台
- 音量控制
- 频谱可视化

### 视觉效果

✅ **CRT 屏幕效果**

- 扫描线叠加层
- 暗角（角落变暗）
- 屏幕闪烁效果
- 所有文字上的绿色荧光发光
- 文字阴影发光效果

✅ **启动序列**

- 启动时的 Vault-Tec 风格启动动画
- ROBCO INDUSTRIES 品牌标识
- 系统初始化消息
- 进度指示器

✅ **屏幕保护程序**

- 空闲时的"烧屏"屏幕保护程序
- 漂移的琥珀色光晕效果
- 防止静态屏幕的荧光烧屏

✅ **Vault Boy 精灵图**

- 多种状态：食物、快乐、正常
- 动画精灵图
- React 状态驱动的动画

### Pip-Boy 样式

✅ **配色方案**

- 主色：`#18FF62`（Pip-Boy 绿）
- 暗色：`#10A83E`（Pip-Boy 绿暗）
- 背景：`#001A00`（Pip-Boy 背景）
- 强调色：`#FFB642`（Pip-Boy 琥珀色）
- 警告：`#FF4136`（Pip-Boy 红）

✅ **排版**

- Roboto Mono（等宽字体）
- 标签和标题大写
- 终端风格的间距和对齐

✅ **音效**

- 点击、悬停、标签切换、确认、错误音效
- 上下文感知的音频反馈

---

## 项目结构

```
Pip-Boy/
├── apps/
│   └── web/                    # Next.js 全栈应用
│       ├── src/
│       │   ├── app/
│       │   │   ├── (pipboy)/      # Pip-Boy 主布局
│       │   │   │   ├── layout.tsx
│       │   │   │   ├── stat/page.tsx
│       │   │   │   ├── inv/page.tsx
│       │   │   │   ├── data/page.tsx
│       │   │   │   │   ├── map/page.tsx
│       │   │   │   │   └── radio/page.tsx
│       │   │   ├── login/         # 身份验证页面
│       │   │   │   └── forgot-password/page.tsx
│       │   │   ├── dashboard/page.tsx
│       │   │   ├── api/
│       │   │   │   │   ├── ai/route.ts      # DeepSeek AI API
│       │   │   │   │   └── sysinfo/route.ts  # 系统诊断
│       │   │   └── components/
│       │   │       ├── pipboy/        # Pip-Boy 风格组件（24 个组件）
│       │   │       │   ├── ui/            # shadcn/ui 组件
│       │   │       └── lib/
│       │   ├── public/
│       │   │   ├── pipboy/          # Pip-Boy 资源（Vault Boy 精灵图、图像）
│       │   │   │   ├── new-vegas.webp  # 新维加斯地标图像
│       │   │   └── favicon/
├── packages/
│   ├── auth/                   # 身份验证配置与逻辑
│   ├── db/                     # 数据库架构与查询
│   ├── env/                    # 环境变量配置
│   └── config/                 # 共享配置
└── local.db                  # SQLite 数据库
```

---

## 快速开始

**前置要求：** Node.js 18+, pnpm

**一次性设置：**

```bash
git clone <repository-url>
cd Pip-Boy
pnpm install
cp apps/web/.env.example apps/web/.env   # 然后编辑 .env
pnpm db:push
pnpm db:generate
pnpm dev
```

应用运行于 [http://localhost:3001](http://localhost:3001)。

**环境变量**（在 `apps/web/.env` 中）：`DATABASE_URL`、`BETTER_AUTH_SECRET`、`BETTER_AUTH_URL`、`CORS_ORIGIN`、`DEEPSEEK_API_KEY`。完整列表请参见 `apps/web/.env.example`。

**脚本命令：**

| 命令 | 描述 |
|---------|-------------|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` / `pnpm start` | 构建 / 运行生产环境 |
| `pnpm check-types` | TypeScript 类型检查 |
| `pnpm db:push` | 推送架构到数据库 |
| `pnpm db:generate` | 生成数据库类型 |
| `pnpm db:migrate` | 运行数据库迁移 |
| `pnpm db:studio` | 打开 Drizzle Studio |
| `pnpm dlx shadcn@latest add <component>` | 添加 shadcn 组件 |

---

## 界面与组件

### 主布局

- **`PipBoyLayout.tsx`** - Pip-Boy 主框架，包含导航和状态栏
  - 顶部标签导航（STAT、INV、DATA、MAP、RADIO）
  - 底部状态栏，包含 HP/AP/等级
  - CRT 屏幕包装器
  - 启动序列和屏幕保护程序集成

- **`CrtScreen.tsx`** - CRT 视觉效果叠加层
  - 扫描线、暗角、闪烁、文字发光

### 身份验证组件

- **`PipSignInForm.tsx`** - RobCo Industries 风格的登录表单
- **`PipSignUpForm.tsx`** - 带密码强度指示器的注册表单
- **`PipCheckbox.tsx`** - 终端风格复选框组件
- **`PipImageModal.tsx`** - 带 CRT 效果的地标图像模态框

### 地图组件

- **`PipMap.tsx`** - 支持平移/缩放的交互式 SVG 地图
- **`MapLocationMarker.tsx`** - 标准地点标记
- **`MapTargetMarker.tsx`** - 带脉冲动画的新维加斯地标
- **`MapRoutePath.tsx`** - 动画 SVG 路线路径
- **`MapControls.tsx`** - 带难度指示器的路线选择器
- **`MapLocationDetails.tsx`** - 地点信息面板

### 数据组件

- **`TerminalChat.tsx`** - AI 聊天界面
  - 终端风格的消息显示
  - SessionStorage 聊天历史
  - 自然流式响应

- **`TerminalHacker.tsx`** - 猜词小游戏
  - ROBCO TERMLINK PROTOCOL 品牌标识
  - 4 次尝试，密码强度反馈

### 其他组件

- **`PipButton.tsx`** - Pip-Boy 风格按钮
- **`PipProgressBar.tsx`** - 带 Pip-Boy 样式的进度条
- **`RadioPlayer.tsx`** - 带频谱可视化的音频播放器
- **`BootSequence.tsx`** - 启动动画
- **`BurnInSaver.tsx`** - 空闲屏幕保护程序
- **`VaultBoySprite.tsx`** - 动画 Vault Boy 精灵图
- **`PageTransition.tsx`** - 页面过渡动画

### UI 组件

- **Header**（页头）
- **ModeToggle**（模式切换）
- **Loader**（加载器）
- **UserMenu**（用户菜单）
- **Button**（shadcn/ui）
- **Input**（shadcn/ui）
- **Card**（shadcn/ui）
- **Checkbox**（shadcn/ui）
- **Dropdown Menu**（shadcn/ui）
- **Skeleton**（shadcn/ui）

### 音效

- **`pipboy-sounds.ts`** - Pip-Boy 音效工具
  - 点击、悬停、标签切换、确认、错误音效
  - Web Audio API 集成

---

## 资源文件

### 图像资源

- **`public/pipboy/`** - Vault Boy 精灵图
  - `VaultBoy_AnimationsFoodLow.png` (655KB)
  - `VaultBoy_AnimationsHappynessLow.png` (478KB)
  - `VaultBoy_AnimationsOk.png` (432KB)

- **`public/new-vegas.webp`** - 新维加斯地标图像
  - Pip-Boy 风格展示
  - 复古未来主义美学

### 音频资源

- 默认电台文件（位于 `public/`）
- 音效音频文件（位于 `public/`）

---

## API 路由

### `/api/ai`

- **POST** - 与 DeepSeek AI 聊天
- Vault-Tec 主题系统提示
- 流式响应
- 基于会话的对话上下文

### `/api/sysinfo`

- **GET** - 系统诊断
- CPU、内存、电池、操作系统、运行时间信息
- 通过 `systeminformation` 包进行实时系统监控

### `/api/auth/[...all]`

- **Better-Auth** 身份验证端点
- 登录、注册、登出
- 会话管理

---

## 故障排除

### 常见问题

**数据库连接错误**

```bash
# 确保数据库已初始化
pnpm db:push
pnpm db:generate
```

**身份验证无法工作**

```bash
# 检查环境变量
echo $DEEPSEEK_API_KEY

# 验证 Better-Auth 配置
pnpm db:studio
```

**构建错误**

```bash
# 清除缓存并重新构建
rm -rf .turbo
pnpm build
```

**地图无法加载**

```bash
# 检查浏览器控制台是否有 panzoom 错误
# 验证图像资源是否存在
ls apps/web/public/
```

---

## 设计理念

本项目旨在忠实重现 **Pip-Boy 3000** 的体验，同时使用现代 Web 技术：

1. **真实美学**：绿色荧光显示器、扫描线、闪烁效果、等宽字体
2. **响应式设计**：支持桌面和移动设备（支持触摸）
3. **性能**：使用 Next.js 16 和 Turbopack 优化构建
4. **类型安全**：完整的 TypeScript 以提高可维护性
5. **渐进增强**：模块化架构，便于添加功能

---

## 贡献

这是一个个人项目。欢迎 fork 并定制，打造您自己的 Pip-Boy 体验！

---

## 许可证

MIT

---

## 致谢

- **Fallout** - 原始 Pip-Boy 3000 界面和设计
- **Better-Tech Stack** - 项目基础
- **@panzoom/panzoom** - 地图平移和缩放库
- **@ai-sdk/deepseek** - AI 集成
- **motion** - 动画库
- **shadcn/ui** - UI 组件
- **lucide-react** - 图标库
- **Drizzle ORM** - 数据库工具包
- **Better-Auth** - 身份验证解决方案

用 ❤️ 为 Fallout 社区构建。
