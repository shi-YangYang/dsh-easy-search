# Implementation Workflow

1. 阅读 `AGENTS.md`、`constitution/`、当前 Spec 与 Plan、相关 Decision。
2. 按 Plan 的模块边界实现，优先复用上游免费实现并去除全部付费/旧品牌依赖。
3. 每个功能部分完成后运行最小相关测试并提交一次。
4. 完整功能完成后运行测试、构建、指纹检查与打包检查。
5. 在真实 DSH 中安装 bundle，验证原生工具、长尾工具和控制面板；执行独立验收。
6. 验收失败时记录 `acceptance.md` / `rework.md`，返工后重新验收。
7. 验收通过后完成品牌文档、推送、npm 发布与 dsh-market PR。
