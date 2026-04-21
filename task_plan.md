# 斗地主积分统计 Web 应用 - 实现计划

## 目标

基于设计文档 `docs/superpowers/specs/2026-04-20-doudizhu-scoring-design.md`，构建一个 React 18 + Vite + Tailwind CSS 的移动端积分统计应用。

## 实现阶段

### 阶段 1：项目脚手架搭建
- **状态**: pending
- **产出**:
  - Vite + React + TypeScript 项目初始化
  - Tailwind CSS 配置（移动端优先）
  - 目录结构：`src/components/`, `src/pages/`, `src/hooks/`, `src/utils/`, `src/types/`
  - 路由配置（React Router）
- **文件**:
  - `package.json`, `vite.config.ts`, `tailwind.config.js`
  - `src/App.tsx`, `src/main.tsx`
  - `src/types/game.ts`（类型定义）

### 阶段 2：数据层 + 工具函数
- **状态**: pending
- **产出**:
  - 类型定义（Game, Player, Round）
  - localStorage 封装（CRUD 操作）
  - 积分计算工具函数
  - ID 生成、日期格式化等工具
- **文件**:
  - `src/types/game.ts`
  - `src/utils/storage.ts`
  - `src/utils/score.ts`

### 阶段 3：新游戏设置页
- **状态**: pending
- **产出**:
  - 左-中-右三位置玩家名输入界面
  - 自动填充上次使用的名字
  - 输入校验（不能为空）
  - 创建游戏并跳转到游戏主界面
- **文件**:
  - `src/pages/NewGamePage.tsx`
  - `src/components/PlayerInput.tsx`

### 阶段 4：游戏主界面（核心）
- **状态**: pending
- **产出**:
  - 积分看板（三人实时积分）
  - 玩家选择器（点击头像选地主）
  - 录入面板（叫分、胜负、地主得分、自动预览）
  - 局况列表（历史每局记录）
  - 操作栏（撤回、暂停、结束）
- **文件**:
  - `src/pages/GamePage.tsx`
  - `src/components/ScoreBoard.tsx`
  - `src/components/PlayerSelector.tsx`
  - `src/components/RoundInput.tsx`
  - `src/components/RoundHistory.tsx`
  - `src/components/ActionBar.tsx`
- **关键逻辑**:
  - 选地主 → 弹出面板 → 输入分数 → 自动算农民分 → 确认
  - 地主得分必须为偶数（农民分需整除）
  - 撤回 = 删除最后一局 round，积分自动重算

### 阶段 5：首页 + 游戏详情页
- **状态**: pending
- **产出**:
  - 首页：进行中游戏卡片、继续游戏按钮、历史列表
  - 游戏详情：完整局况、统计信息
- **文件**:
  - `src/pages/HomePage.tsx`
  - `src/pages/GameDetailPage.tsx`
  - `src/components/ActiveGameCard.tsx`
  - `src/components/GameStats.tsx`

### 阶段 6：样式优化 + 移动端适配
- **状态**: pending
- **产出**:
  - 响应式布局（平板优先 768-1024px，兼容手机 320px+）
  - 触摸友好（44px 最小点击区域）
  - 色彩方案：正分绿色、负分红色
  - 弹出面板动画
- **依赖**: 阶段 3-5 全部完成

### 阶段 7：测试 + 收尾
- **状态**: pending
- **产出**:
  - 手动测试所有流程
  - 修复边界情况（空状态、极端分数等）
  - 确认 localStorage 持久化正常
  - 构建生产版本

## 遇到的错误

| 错误 | 尝试次数 | 解决方案 |
|------|---------|---------|
| （暂无） | | |

## 关键决策记录

| 决策 | 原因 |
|------|------|
| 用户直接输入地主最终分数 | 用户要求极简操作，应用只做累计 |
| 叫分仅作记录项 | 不影响计算，保留作为局况信息 |
| 积分不单独存储，实时累算 rounds | 数据源唯一，避免不一致 |
