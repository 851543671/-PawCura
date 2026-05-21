# PawCura 多 Agent Prompt 目录

这个目录存放 PawCura / THREEDOGS 项目的多 Agent Prompt。

## Agent 列表

- `control-agent.md`：总控 Agent，负责任务调度、合并、冲突检查。
- `pm-agent.md`：产品经理 Agent，负责需求拆解、模块划分、API 关系和优先级。
- `architect-agent.md`：架构 Agent，负责技术栈、目录结构、数据库模型和服务关系图。
- `frontend-agent.md`：前端 Agent，负责微信小程序页面和交互。
- `backend-agent.md`：后端 Agent，负责 API、数据模型、鉴权和业务逻辑。
- `test-agent.md`：测试 Agent，负责测试用例、Bug 列表和测试报告。
- `review-agent.md`：代码审查 Agent，负责性能、安全、架构和医疗安全风险审查。
- `deploy-agent.md`：发布 Agent，负责发布检查、环境配置和回滚方案。

## 推荐使用方式

先把需求发给 `control-agent.md`，由总控 Agent 决定要调用哪些角色。

如果需求很小，也可以直接使用某一个 Agent。例如：

- 只拆需求：用 `pm-agent.md`
- 只做架构：用 `architect-agent.md`
- 只改页面：用 `frontend-agent.md`
- 只审查代码：用 `review-agent.md`

## PawCura 项目特别规则

- 不允许 AI 确诊。
- 不允许 AI 开药。
- 不允许承诺疗效。
- 中高风险必须建议咨询执业兽医或线下医院。
- 所有 AI 结果必须提示“仅供初步参考，不能替代执业兽医诊断”。

