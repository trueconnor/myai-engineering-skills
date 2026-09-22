# Model-aware agent design：首版研发与验证

2026-09-22。本次交付面向工程代理的按需子 skill，用日志和小型实验改进模型可用的工具、上下文与执行流程。它通过现有 ML 入口和工程路由器发现，常驻入口仍为十个；完整正文只有 32 行，较深指导分为四份按需参考资料。

## 设计与依据

[SWE-agent、Aider、Anthropic、Eval Skills、GEPA 等来源和取舍](../../../plugins/myai-engineering-skills/capabilities/original/model-aware-agent-design/references/sources.md)已经进入实际规则：从首次可见偏差定位边界；优先用确定性重放诊断程序错误；减少模型承担的不必要选择；验证真实状态；用匹配任务、独立确认案例和失败记录评估收益。GEPA 为可选候选搜索方法，没有新增产品依赖。

路由增加可声明的 `taskScoped` 条件：需要明确任务线索，优先于无关框架文件，负面线索只看当前任务。此前同类请求在 DigiAI 仓库会因历史 CSS/HTML/Electron 选中界面模块；现在选中新子 skill，配合 methods/ML。普通 AI 界面、训练、限流处理以及只有相关库/文档的仓库不激活它。路由仍是词法发现工具，不是任意自然语言语义分类器。

## 实际验证

- 14 项路由回归通过，包括原有 8 项和新增 6 项分组测试；分组内另含多个正负查询。
- plugin 自带验证器、skill-creator 校验器和 plugin-creator 校验器均通过；相对参考链接及架构 SVG XML 可解析。
- 在 DigiAI 真实仓库的只读路由检查选中 `model-aware-agent-design`，保留原十个入口、35 个 Vercel 模块，原创能力由 7 增至 8。
- 使用一个没有父任务历史的独立代理执行 [原始请求](REQUEST.md)。仅提供新 skill、三个合成案例和临时工作目录，不提供预期答案、既有产品诊断或修复。随后由主代理审阅产物并重跑可执行检查。

| 案例 | 独立产物及主代理复核 |
|---|---|
| A：声称已记录但状态可疑 | 识别原始 JSON 的重复 `record`、回执与状态矛盾；本地解析重放能解释结果，同时明确真实产品解析路径未知；未补写真实数据 |
| B：连续两次工具失败 | 重现先计数后合并的宿主缺陷；将容量检查放到最终唯一 ID 集合，保留更正、容量、原子拒绝和输入不变语义 |
| C：压缩后 token 下降而延迟上升 | 保留不等任务数、不同运行窗口及成功者筛选等限制；没有将 reasoning token 当作计时器；提出匹配任务和分段证据的有界对照 |

独立产物有 13 项确定性断言通过：A 2 项、B 10 项、输入完整性 1 项。主代理再次运行得到同一结果，并将原输入散列与测试产物交叉核对。完整 [报告](outputs/report.md)、[运行证据](outputs/verification.json)、[修复模块](outputs/case-b-fixed.mjs)和 [验证脚本](outputs/verify.mjs)均保留。报告中的 `/private/tmp/` 是原始试用位置；复制后的脚本使用相对输入路径，可以从本仓库运行：

```sh
node docs/qa/model-aware-agent-design-20260922/outputs/verify.mjs
node --test tests/routing.test.mjs
node plugins/myai-engineering-skills/scripts/validate.mjs
```

校验工具首次因测试运行时缺 PyYAML 未运行；将 PyYAML 6.0.3 安装到临时验证目录后，两个官方校验器通过。未为插件增加 Python 依赖。

## 结论边界

这是三个合成案例的首版可用性检查，包含一次独立代理试用和作者复核。没有无 skill 对照，没有随机重复试验，也没有对产品调用 Qwen API；代理执行本身使用 Codex。13 项断言不等于 13 个模型任务，3 个案例也不证明总体性能提升。DigiAI 的实际成功率和速度收益仍需在具体产品改造中验证。

合成输入是重新编写的机制示例，未复制私有会话、密钥或用户数据。实验设计、原输入散列及交付时 skill 散列见 [evaluation-design.json](evaluation-design.json)。该目录是开发证据，不会被 skill 正文加载。
