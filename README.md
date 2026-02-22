# GrammarMaster - 英语语法互动练习

这是一个专为初中生设计的英语语法填空互动练习平台。

## 功能特点
- **情境化练习**：真实语境下的填空挑战。
- **即时反馈**：提交即判，错题高亮。
- **深度解析**：提供正确答案、语法规则、配套例句及常见错误辨析。
- **AI 动态出题**：集成 Google Gemini API，根据学习情况动态生成题目。

## 部署说明 (Vercel)

1. **推送代码到 GitHub**：
   - 在 GitHub 上创建一个新仓库。
   - 将本地代码推送到该仓库。

2. **在 Vercel 中导入项目**：
   - 登录 [Vercel](https://vercel.com/)。
   - 点击 "Add New" -> "Project"。
   - 选择你的 GitHub 仓库并点击 "Import"。

3. **配置环境变量 (关键步骤)**：
   - 在 Vercel 的项目设置中，找到 **Environment Variables**。
   - 添加以下变量：
     - `GEMINI_API_KEY`: 填入你的 Google AI Studio API Key。
   - **注意**：由于 Vite 的安全机制，我们在 `vite.config.ts` 中已经配置了将此变量注入到客户端。

4. **部署**：
   - 点击 "Deploy"。Vercel 会自动识别 Vite 配置并完成构建。

## 技术栈
- React 19
- TypeScript
- Tailwind CSS 4
- Motion (动画)
- Lucide React (图标)
- Google Gemini API
