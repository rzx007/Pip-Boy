这是一份为您定制的 **Pip-Boy 3000 风格应用开发指南**。它涵盖了从设计逻辑到具体代码实现的完整方案。

---

# ☢️ 项目文档：Pip-Boy Next Gen (Web Edition)

## 1. 项目愿景

利用现代 Web 技术（Next.js）重塑《辐射》系列中经典的 Pip-Boy 个人终端。这不仅是一个 UI 练习，更是一个集成了系统监控、任务管理和多媒体播放的实用工具。

## 2. 技术栈 (Tech Stack)

* **框架**: Next.js 14+ (App Router)
* **语言**: TypeScript
* **样式**: Tailwind CSS + CSS Modules (用于复杂滤镜)
* **动画**: Framer Motion (处理菜单切换和弹出效果)
* **状态管理**: Zustand (轻量级，适合模拟硬件状态)
* **后端 API**: Next.js API Routes + `systeminformation` (获取主机硬件数据)
* **音效**: Use-Sound 钩子 (基于 Howler.js)

## 3. 视觉与风格指南 (Visual & Style)

* **核心色板**:
  * 经典绿 (Fallout 3): `#18FF62` (主色), `#001A00` (底色)
  * 琥珀色 (New Vegas): `#FFB642`
  * 警示红: `#FF4136`
* **字体**: `Monofonto` (需下载 OTF 放入 public 目录) 或 `Roboto Mono`。
* **核心特性**: 扫描线、屏幕闪烁、边角阴影、文字外发光、打字机输入动画。

---

## 4. 核心组件代码：CRT 屏幕滤镜

这是 Pip-Boy 灵魂所在。我们创建一个 `CrtScreen` 组件，它作为一个容器包裹应用的所有内容。

### A. CSS 样式 (styles/crt.module.css)

```css
.container {
  position: relative;
  width: 100%;
  height: 100vh;
  background: #001000;
  overflow: hidden;
  color: #18ff62;
}

/* 扫描线效果 */
.scanlines {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(
    rgba(18, 16, 16, 0) 50%, 
    rgba(0, 0, 0, 0.1) 50%
  ), 
  linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
  background-size: 100% 3px, 3px 100%;
  z-index: 10;
  pointer-events: none;
}

/* 屏幕阴影（内凹感） */
.vignette {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(circle, transparent 60%, rgba(0,0,0,0.6) 100%);
  z-index: 11;
  pointer-events: none;
}

/* 屏幕闪烁动画 */
@keyframes flicker {
  0% { opacity: 0.983; }
  5% { opacity: 0.952; }
  10% { opacity: 0.991; }
  15% { opacity: 0.933; }
  20% { opacity: 0.984; }
  /* ... 可以添加更多随机感 */
  100% { opacity: 0.99; }
}

.flicker {
  animation: flicker 0.15s infinite;
}

/* 文字发光 */
.glowText {
  text-shadow: 0 0 8px rgba(24, 255, 98, 0.6);
}
```

### B. React 组件 (components/CrtScreen.tsx)

```tsx
import React, { ReactNode } from 'react';
import styles from '../styles/crt.module.css';

interface CrtScreenProps {
  children: ReactNode;
}

const CrtScreen = ({ children }: CrtScreenProps) => {
  return (
    <div className={styles.container}>
      {/* 覆盖层 */}
      <div className={styles.scanlines} />
      <div className={styles.vignette} />
      
      {/* 内容层 */}
      <div className={`relative z-0 h-full w-full p-8 ${styles.flicker} ${styles.glowText}`}>
        {children}
      </div>

      {/* 底部装饰：CRT 关机效果（可选） */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-green-900 opacity-20" />
    </div>
  );
};

export default CrtScreen;
```

---

## 5. 功能模块设计 (Functional Modules)

### 1. STAT (状态)

* **数据源**: Next.js API 调用 `systeminformation` 库。
* **显示**:
  * CPU 负载 -> 对应 Vault Boy 的状态。
  * 内存进度条 -> 经典绿色条状图。
  * 健康度 (HP) -> 实际主机的电量。

### 2. INV (库存)

* **功能**: 本地任务管理器 (Todo List)。
* **视觉**: 点击项目时发出机械声，显示任务描述、截止日期（Weight/Value）。

### 3. DATA (数据)

* **功能**: 显示 RSS 新闻或系统日志。
* **小游戏**: 嵌入一个简单的“终端黑客”小游戏（猜单词）。

### 4. RADIO (电台)

* **功能**: 播放本地音乐或流媒体。
* **UI**: 显示频率波动图（使用 Web Audio API 的 `AnalyserNode` 实现可视化绿色频谱图）。

---

## 6. 实施路线图 (Roadmap)

### 第一阶段：视觉基座 (Week 1)

1. 初始化 Next.js 项目，配置 Tailwind。
2. 实现 `CrtScreen` 滤镜和 `Monofonto` 字体加载。
3. 建立 `Layout` 组件，包含顶部 Tab (STAT, INV, DATA, MAP, RADIO)。

### 第二阶段：交互与动效 (Week 1-2)

1. 集成 `use-sound` 钩子，添加全局点击声和菜单切换声。
2. 使用 Framer Motion 实现菜单页面左右滑动的切场效果。
3. 制作通用的 `PipButton` 和 `PipProgressBar` 组件。

### 第三阶段：数据接入 (Week 2)

1. 编写 API Route `/api/sysinfo` 获取 CPU/RAM 信息。
2. 对接 Vault Boy 资源，根据数据切换动画帧。
3. 开发 “Inventory” 模块，利用 `localStorage` 持久化任务数据。

### 第四阶段：细节打磨 (Week 3)

1. 添加 PWA 支持，让应用可以“安装”在手机上。
2. 加入 Boot Sequence（开机自检代码滚屏效果）。
3. **彩蛋**: 模拟屏幕在长时间静止后出现的“烧屏”保护色。

---

## 7. 资源获取建议

* **动画**: 到 [Spriters Resource](https://www.spriters-resource.com/) 下载 Vault Boy 精灵图，用 CSS `steps()` 播放。
* **音效**: 提取自游戏文件，或在 GitHub 搜索 `Pipboy sounds` 仓库。
* **图标**: 使用 [Font Awesome](https://fontawesome.com/) 或自定义 SVG，通过 CSS Filter 调整为单色。

这套方案兼顾了视觉还原度和开发效率。Next.js 的服务端能力让你不仅能做一个 UI，还能真正读取系统状态，打造一个属于自己的“真实” Pip-Boy。
