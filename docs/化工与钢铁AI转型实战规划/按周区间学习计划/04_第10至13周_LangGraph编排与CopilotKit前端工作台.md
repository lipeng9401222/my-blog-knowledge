---
title: 04｜第 10–13 周：LangGraph编排、MCP与CopilotKit工作台
date: 2026-12-05
category: 化工与钢铁AI转型实战规划
tags:
  - 第10-13周
  - LangGraph
  - MCP
  - CopilotKit
  - n8n
description: 第四周区间（W10-W13）：LangGraph持久化状态机、FastMCP工业工具、n8n飞书巡检与CopilotKit生成式卡片及车间HITL审批闭环
comment: false
---

# 第 10–13 周区间：LangGraph 编排、MCP 与 CopilotKit 前端护城河

> 🗄️ **本区间同步数据库任务**：掌握 `LangGraph AsyncSqliteSaver` 状态快照表原理、`Redis Stream` 断线重连事件流（对照 `knowledge-llm` 源码），以及 `sqlglot` AST 只读沙箱实现安全受控的工业报表 `Text-to-SQL`。

## 第五章：第四阶段 · LangGraph 编排、MCP 与 CopilotKit 前端护城河（第 10–13 周）

> 💡 **实战提示**：
> **这是你作为前端工程师拉开与后端算法选手身位的“王牌决胜月”！**
> 前 9 周你已经把“左脑时序预测（第二阶段）”和“右脑 RAG+图谱（第三阶段）”全部铸造完毕。现在，我们将用 **`LangGraph` + `FastMCP` + `n8n` + `CopilotKit v2 (AG-UI 1.0)`** 把它们编织成一个能看懂大屏状态、能画 ECharts 诊断卡、能在下发高危工单前弹窗请班长签批的工业级有状态智能体！
> **节奏换算**：16周版为 `W10–W13`；12周版压缩为 `W7–W9`（W7 搞定 LangGraph+MCP，W8-W9 搞定 CopilotKit+HITL+n8n）；24周版扩展为 `W13–W18`。

---

### 第 10 周：LangGraph 有状态图编排、SQLite 断点续跑与 Middleware 架构

#### 🎯 本周核心目标 & 攻克 JD 条目
- **核心目标**：用你熟悉的 Redux / XState 状态机思维彻底掌握 **`LangGraph v1`**（`StateGraph`、条件路由边、`AsyncSqliteSaver` 持久化 Checkpointer、`interrupt()` 原生挂起恢复），并深度精读本地 `knowledge-llm` 最精妙的 **Agent Middleware 洋葱圈架构**。
- **攻克 JD 条目**：`职责 1（大模型与传统 ML 协同应用编排）`、`加分 3（熟悉主流 Agent 框架）`。

#### 📅 周一至周日每日任务排期表

| 时间段 | 时长 | 学习主题与 `knowledge-llm` 源码精读任务 | 当晚具体动手产出 |
| :--- | :---: | :--- | :--- |
| **周一晚** | 2h | **重磅源码精读**：打开本地 `/Users/juanjuan/Projects/personal/智途优程/knowledge-llm/backend/package/yuxi/agents/buildin/chatbot/graph.py`（共 103 行）与 `agents/middlewares/` 目录！看懂生产级系统是如何用 `KnowledgeBaseMiddleware`、`RuntimeConfigMiddleware`、`SummaryOffloadMiddleware`（超 90k tokens 自动摘要卸载）解耦复杂 Agent 能力的 | 绘制一张 Mermaid《Yuxi-Know 中间件装配架构与工业诊断状态机对照图》 |
| **周二晚** | 2h | 手写工业诊断 `StateGraph`：定义强类型状态 `ChemGuardGraphState`，串联 4 个核心节点：`intent_router`（意图分流）→ `ml_left_brain_node`（调第 4/5 周异常分与 ONNX 预测）→ `rag_kg_right_brain_node`（调第 7/9 周规程与联锁图）→ `synthesis_node`（综合研判） | 编写 `app/agents/chemguard_graph.py` 并导出 Mermaid 图结构验证边连接 |
| **周三晚** | 2h | **条件边（Conditional Edges）与自纠错重试**：当检索得分过低时自动触发 `query_rewrite` 重写位号查询词（最多循环 1 次防死循环烧钱！）；当云端 LLM 超时 `> 12s` 时自动走 `deterministic_fallback_node` 降级边直接输出左脑数值告警 | 单测模拟 DeepSeek API 断网报错，验证系统 100% 优雅降级不崩盘！ |
| **周四晚** | 2h | **`AsyncSqliteSaver` 断点持久化实战**：挂载本地 `./data/checkpoints.sqlite`，演示执行到第 2 个节点时强行 `kill -9` 重启后端进程，传入相同 `thread_id` 后直接从第 3 个节点无缝续跑！ | 掌握 `get_state(config)` 与 `get_state_history(config)` 时光机调试 |
| **周五晚** | 2h | **LangGraph 原生 `interrupt()` 人工审批原语实战**：精读 `knowledge-llm/backend/test/unit/services/test_chat_stream_interrupt.py`，在写入模拟 MES 工单节点前调用 `human_feedback = interrupt({...})` 挂起状态机，再用 `Command(resume=...)` 唤醒完成写库 | 跑通命令行态完整的“推理 → 挂起 → 人工改参数 → Resume 执行”闭环 |
| **周六全天** | 4h | **闭环实验（上）**：借鉴 `knowledge-llm` 的 `SummaryOffloadMiddleware` 思想，为你的工业诊断图加上“长对话历史自动保留设备位号与未结工单摘要”的上下文修剪器（防止值班长聊 30 轮后 Token 费用爆炸） | 完成 `app/agents/context_trimmer.py` |
| **周日半天** | 3h | **闭环实验（下）**：将完整状态机接入 FastAPI 流式端点，用 `pytest` 跑通正常咨询、紧急超温联锁（触发中断审批）、API 超时降级三条完整分支路径，打 Tag `v1.0-week10` | 产出完整可断点恢复的工业诊断认知内核 |

#### 🛠️ 本周实操步骤、核心命令与代码脚手架

```bash
cd ~/Projects/personal/industrial-copilot-platform/backend
uv add langgraph langgraph-checkpoint-sqlite aiosqlite

# 精读本地 knowledge-llm 的智能体图组装与上下文压缩中间件核心源码
cat /Users/juanjuan/Projects/personal/智途优程/knowledge-llm/backend/package/yuxi/agents/buildin/chatbot/graph.py
head -n 100 /Users/juanjuan/Projects/personal/智途优程/knowledge-llm/backend/package/yuxi/agents/middlewares/summary_middleware.py
```

<details>
<summary>📄 点击展开：带超时降级与 `interrupt()` 安全挂起的工业 LangGraph 核心编排 `app/agents/chemguard_graph.py`</summary>

```python
from typing import Literal
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt
from app.agents.state import IndustrialAgentState

async def ml_anomaly_node(state: IndustrialAgentState) -> dict:
    unit = state.get("active_unit") or {"unit_id": "R-101", "pv_temp_c": 189.2, "sv_temp_c": 180.0}
    # 实操中调用第 4/5 周封装好的 IsolationForest + ONNX Predictor
    score = 0.92 if (unit["pv_temp_c"] - unit["sv_temp_c"]) > 5.0 else 0.15
    risk = "P1_CRITICAL" if score > 0.8 else "NORMAL"
    return {"risk_level": risk}

def route_by_risk(state: IndustrialAgentState) -> Literal["rag_kg_lookup", "safe_summary"]:
    return "rag_kg_lookup" if state.get("risk_level") == "P1_CRITICAL" else "safe_summary"

async def rag_kg_lookup_node(state: IndustrialAgentState) -> dict:
    # 检索 SOP 条款与 SQLite 联锁图谱
    return {}

async def mes_hitl_gate_node(state: IndustrialAgentState) -> dict:
    # 触发 LangGraph 原生挂起！状态自动存入 SQLite，零 CPU 等待班长审批
    approval = interrupt({
        "action": "CREATE_MES_WORKORDER",
        "unit_id": state["active_unit"]["unit_id"],
        "recommended_valve": "FIC-103",
        "recommended_opening_pct": 80,
    })
    if approval.get("decision") == "APPROVED":
        # 执行幂等 MES 工单创建
        return {}
    return {}

async def safe_summary_node(state: IndustrialAgentState) -> dict:
    return {}

def build_chemguard_workflow() -> StateGraph:
    builder = StateGraph(IndustrialAgentState)
    builder.add_node("ml_check", ml_anomaly_node)
    builder.add_node("rag_kg_lookup", rag_kg_lookup_node)
    builder.add_node("mes_hitl_gate", mes_hitl_gate_node)
    builder.add_node("safe_summary", safe_summary_node)

    builder.add_edge(START, "ml_check")
    builder.add_conditional_edges("ml_check", route_by_risk)
    builder.add_edge("rag_kg_lookup", "mes_hitl_gate")
    builder.add_edge("mes_hitl_gate", END)
    builder.add_edge("safe_summary", END)
    return builder
```

</details>

#### 📦 本周可视化交付产物
- `app/agents/chemguard_graph.py` 有状态诊断工作流 + `./data/checkpoints.sqlite` 断点库。

#### ✅ 本周通关自测门禁（DoD Checklist & 面试自测）
- [ ] 挂起在 `mes_hitl_gate` 时重启 FastAPI 服务，之后调用恢复接口依然能精确读取挂起前的所有传感器状态并完成工单落库。
- **💬 面试自测题**：*“如果车间班长收到审批弹窗后去现场看了一眼阀门，20 分钟后才回来点‘批准’，传统 HTTP 长连接早就超时断开了，你的 LangGraph 怎么做到不丢上下文且不占内存？”*
  - **参考要点**：绝不能用 `await asyncio.sleep()` 挂着协程死等！LangGraph 在执行到 `interrupt()` 时，会通过 `AsyncSqliteSaver` 将当前图的节点游标、消息历史和共享状态完整序列化写入磁盘 SQLite，随即**彻底结束本次 HTTP/SSE 请求并释放全部内存**；20 分钟后班长点击批准，前端携带同一 `thread_id` 与审批载荷发起新请求，LangGraph 从 SQLite 反序列化恢复现场，从 `interrupt()` 返回值处精准往下继续运行。

---

### 第 11 周：FastMCP 工业标准工具服务与 2核4G n8n 自动化告警巡检

#### 🎯 本周核心目标 & 攻克 JD 条目
- **核心目标**：使用 **`FastMCP`（Model Context Protocol）** 将前 9 周开发的时序检测、混合检索、图谱追溯与模拟 MES 接口标准化为可插拔工业工具集；并在 2核4G 云服务器上以 **`512MB` 严格内存限额部署 `n8n`** 实现后台无人值守定时异常巡检与飞书/企微告警 Webhook 推送，同时完成与 `Dify / FastGPT` 的架构对照。
- **攻克 JD 条目**：`职责 3（对接 MES/工业互联网平台）`、`加分 3（熟悉 Dify/n8n 等编排工具或 Agent 框架）`、`加分 4（了解 MES/SCADA/DCS 交互逻辑）`。

#### 📅 周一至周日每日任务排期表

| 时间段 | 时长 | 学习主题与 `knowledge-llm` 源码精读任务 | 当晚具体动手产出 |
| :--- | :---: | :--- | :--- |
| **周一晚** | 2h | 精读 `/Users/juanjuan/Projects/personal/智途优程/knowledge-llm/backend/package/yuxi/services/mcp_service.py`，搞懂 MCP Host/Client 如何动态发现远程 MCP Server 工具并自动转换为 LangChain/LangGraph Tools | 安装 `mcp` 官方 Python SDK（含 `FastMCP`），跑通首个本地 `stdio` / `streamable-http` MCP 工具演示 |
| **周二晚** | 2h | 编写工业标准 **`industrial_mcp_server.py`**：一次性封装 4 把核心武器——① `query_scada_anomaly_and_forecast`、② `search_active_sop_hybrid`、③ `trace_interlock_graph`、④ `create_idempotent_mes_workorder` | 使用 MCP Inspector 测试四把工具的 JSON Schema 描述清晰度与错误兜底信息 |
| **周三晚** | 2h | **模拟 MES 生产级契约实现**：实现 SQLite `mes_workorders` 与排产微调表 `mes_schedules`（支持化工幂等键 `idempotency_key` 防重复派单 + 钢铁排产调整 **CAS 乐观锁版本号 `version`** 防多班组并发覆盖！） | 编写并发冲突单测验证 `409 Conflict` 乐观锁保护生效 |
| **周四晚** | 2h | **在 2核4G 云服务器上限额部署 `n8n`（`mem_limit: 512m`）**：为什么选 `n8n` 做定时巡检触发器？因为 LangGraph 擅长对话式复杂推理，而“每隔 5 分钟轮询一次 DCS 异常分 → 超 0.85 自动调 Agent 生成预诊断摘要 → 推送飞书/钉钉群机器人卡片”用 `n8n` 拖拽 4 个节点 10 分钟就能交付运维团队自己维护！ | 云端启动 `n8n` 容器（实测常驻仅 `~320 MB`），配置首条化工夜班自动巡检工作流 |
| **周五晚** | 2h | **Dify / FastGPT 深度对照实验（面试满分准备）**：试用云端免费版或在本地 Mac 临时拉起体验 Dify Workflow 节点编排，撰写《工业现场 Dify / FastGPT / n8n / LangGraph 四大编排方案选型矩阵》 | 明确面试话术：POC 快速知识问答可用 Dify，跨系统定时巡检告警用 n8n，高安全定制 HITL 与双脑状态协同必须上 LangGraph + CopilotKit！ |
| **周六全天** | 4h | **闭环实验（上）**：将 `industrial_mcp_server` 接入第 10 周的 `ChemGuard` LangGraph 主图，并打通 `n8n` 定时探测到反应釜温升斜率超标后自动向飞书/企业微信测试群推送带“一键点击打开中控诊断台（附预生成 `threadId`）”的告警卡片！ | 手机飞书/企微真实收到带诊断链接的工业一级预警推送！ |
| **周日半天** | 3h | **闭环实验（下）**：导出 `n8n` 巡检工作流 JSON 备份至仓库 `deploy/n8n_workflows/reactor_patrol.json`（基础设施即代码！），检查 2核4G 全栈含 `n8n` 总内存，打 Tag `v1.1-week11` | 更新《2核4G 内存账本 v4》（Nginx + FastAPI + n8n 合计常驻约 `~950 MB`） |

#### 🛠️ 本周实操步骤、核心命令与代码脚手架

```bash
cd ~/Projects/personal/industrial-copilot-platform/backend
uv add "mcp[cli]" langchain-mcp-adapters
```

<details>
<summary>📄 点击展开：`FastMCP` 工业四合一标准工具服务 & 2核4G `n8n` 限额容器配置</summary>

```python
# backend/app/mcp/industrial_mcp_server.py
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("Industrial-OT-IT-Bridge")

@mcp.tool()
async def query_scada_anomaly_and_forecast(unit_id: str, window_minutes: int = 30) -> dict:
    """读取指定反应釜或高炉最近时序特征、IsolationForest异常分及未来10分钟ONNX预测曲线（只读L2接口）"""
    # 调用 Phase 2 封装好的本地推理引擎
    return {
        "unit_id": unit_id,
        "pv_sv_delta": 9.2,
        "slope_c_per_min": 0.74,
        "iforest_anomaly_score": 0.91,
        "onnx_forecast_10m": [190.1, 191.4, 192.9, 194.3, 195.6],
    }

@mcp.tool()
async def trace_interlock_graph(tag_id: str, max_hops: int = 2) -> dict:
    """在确定性设备联锁知识图谱中查询指定传感器/阀门的上下游因果传播路径"""
    # 调用 Phase 3 SQLiteNetworkXGraphStore
    return {"center": tag_id, "paths": [f"({tag_id}) -[TRIGGERS_INTERLOCK]-> (SIS-102) -[ACTUATES]-> (XV-102)"]}

if __name__ == "__main__":
    mcp.run(transport="stdio")
```

```yaml
# 追加至 deploy/docker-compose.yml 中的 2核4G 安全限额 n8n 服务配置
  n8n-patrol:
    image: n8nio/n8n:latest
    container_name: ind-n8n
    restart: unless-stopped
    mem_limit: 512m
    environment:
      - N8N_DIAGNOSTICS_ENABLED=false
      - NODE_OPTIONS=--max-old-space-size=384
      - GENERIC_TIMEZONE=Asia/Shanghai
    ports:
      - "127.0.0.1:5678:5678"   # 仅绑定本机回环或经 Nginx BasicAuth 保护，严禁裸奔公网！
    volumes:
      - n8n_data:/home/node/.n8n
```

</details>

#### 📦 本周可视化交付产物
- `app/mcp/industrial_mcp_server.py` 工业标准 MCP 工具桥。
- `deploy/n8n_workflows/reactor_patrol.json` 自动巡检告警流 + 手机飞书/企微告警实拍截图。

#### ✅ 本周通关自测门禁（DoD Checklist & 面试自测）
- [ ] `n8n` 容器配置了 `NODE_OPTIONS=--max-old-space-size=384` 与 `mem_limit: 512m`，运行 24 小时无内存溢出。
- [ ] 模拟 MES 接口对同一 `idempotency_key` 连发 5 次 POST 请求，数据库严格只生成 1 条工单记录。
- **💬 面试自测题**：*“既然有了 Dify 和 n8n 这种低代码工具，企业为什么还要高薪招会写 Python LangGraph 的工程师？”*
  - **参考要点**：低代码平台解决了 **0 到 60 分的固定线性流水线与常规 FAQ 搭建**（例如我用 `n8n` 做后台定时轮询和飞书 Webhook 告警就极高效）；但进入 **60 到 95 分的核心生产深水区**时，低代码会撞上三堵墙：① 无法与现有复杂业务控台做细粒度的双向增量状态同步（Shared State）与受控 ECharts 组件渲染；② 难以把自定义 `PyTorch ONNX` 毫秒级推理、位号级前置过滤和幂等事务锁深度编排进循环自纠错图；③ 2核4G 边缘节点根本跑不动 Dify 全家桶（Postgres+Redis+Weaviate+Sandbox 动辄 4GB+）。两者协同才是最佳工程解。

---

### 第 12 周：CopilotKit v2 + AG-UI 1.0 全栈打通与受控 ECharts/SOP 卡片渲染

#### 🎯 本周核心目标 & 攻克 JD 条目
- **核心目标**：全面兑现《[03-CopilotKit与AG-UI前端转Agent核心实战手册](./03-CopilotKit与AG-UI前端转Agent核心实战手册.md)》前两大武器！打通 `React 19 + CopilotRuntime (Hono) + Python FastAPI LangGraphAGUIAgent`，落地 **`useAgent` 双向设备状态同步**与 **`useRenderToolCall` 受控渲染 ECharts 反应釜预测卡片 + PDF 原文高亮溯源卡**！
- **攻克 JD 条目**：`职责 1/4（应用界面交互与知识溯源落地）`、`通用 1（让非技术工艺同事一眼看懂并信任 AI）`、`FDE-2（72小时极速构建全栈行业工作台）`。

#### 📅 周一至周日每日任务排期表

| 时间段 | 时长 | 学习主题与源码对比任务 | 当晚具体动手产出 |
| :--- | :---: | :--- | :--- |
| **周一晚** | 2h | 对照阅读本地 `knowledge-llm/web/src/views/AgentView.vue` 与 `composables/useAgentRunStream.js`（359行手写流解析），再精读本规划第 `03` 篇手册第 1–2 章，彻底吃透 AG-UI 1.0 事件流原理 | 在后端安装 `copilotkit` 与 `ag-ui-langgraph`，挂载 `/copilotkit/chemguard` 端点 |
| **周二晚** | 2h | 搭建极轻量 **Hono `CopilotRuntime` 网关**（`runtime-gateway/`，常驻仅 `~120MB`），前端接入 `@copilotkit/react-core/v2` 的 `<CopilotKitProvider>`，打开浏览器 **CopilotKit Inspector** 看到首条 AG-UI 事件握手成功！ | 打通 React ↔ Hono Runtime ↔ Python LangGraph 全链路流式对话 |
| **周三晚** | 2h | **实操武器 ①：`useAgent` 双向共享状态**：开发顶部机组切换栏（`R-101 聚合釜` / `R-102 精制釜`），点击切换即时调用 `agent.setState()`；后端节点通过 `copilotkit_emit_state` 实时把风险等级与现场仪表核查清单推回前端面板 | 验证：切换机组后只输入“当前状态正常吗？”，AI 自动识别新机组无需重复报名字！ |
| **周四晚** | 2h | **实操武器 ②（上）：`useRenderToolCall` 受控渲染 ECharts 温压异常预测卡**：处理 `status === "inProgress"` 脉冲骨架屏防白屏，在 `complete` 态绘制“实测曲线 + ONNX 未来10分钟虚线预测 + SIS 195℃ 硬联锁红线” | 对话流中直接丝滑生长出高精度 ECharts 交互图表卡片！ |
| **周五晚** | 2h | **实操武器 ②（下）：SOP 条款高亮溯源卡与右侧 PDF/原文抽屉联动**：点击诊断卡底部的 `定位原文 P.18 ↗` 按钮，右侧自动滑出规程原文预览抽屉并黄色高亮命中的安全操作条款 | 实现工业 RAG “句句有出处、点击即核验”的零幻觉交互闭环 |
| **周六全天** | 4h | **闭环实验（上）**：设计三栏式深色工业中控台专业布局——**左栏**：设备列表与实时关键指标磁贴；**中栏**：主趋势大屏 + `@antv/g6` 联锁拓扑图（W9 成果汇入！）；**右栏**：嵌入式 Copilot 诊断副驾驶 | 界面质感直接拉满，彻底摆脱“黑白简陋聊天框”廉价感！ |
| **周日半天** | 3h | **闭环实验（下）**：补充声明式 `A2UI 1.0` JSON 动态渲染组件 `ShiftChecklistSurface`（用于渲染交接班巡检小结），打下 Git Tag `v1.2-week12` | 截存三栏工业副驾驶高清全景图（未来直接放进简历作品集首页！） |

#### 🛠️ 本周实操步骤、核心命令与代码脚手架

```bash
# 1. Python 后端安装 CopilotKit 与 AG-UI LangGraph 官方桥接包
cd ~/Projects/personal/industrial-copilot-platform/backend
uv add copilotkit ag-ui-langgraph ag-ui-protocol

# 2. 创建极轻 Hono CopilotRuntime 网关（适配 2核4G 低内存要求）
mkdir -p ~/Projects/personal/industrial-copilot-platform/runtime-gateway
cd ~/Projects/personal/industrial-copilot-platform/runtime-gateway
pnpm init
pnpm add hono @hono/node-server @copilotkit/runtime
pnpm add -D typescript tsx @types/node

# 3. 前端安装 CopilotKit React Core (含 /v2 API 与内置样式)
cd ~/Projects/personal/industrial-copilot-platform/frontend
pnpm add @copilotkit/react-core @copilotkit/react-ui
```

> **代码脚手架指引**：本周完整的前后端配对代码（`UnitSwitcherHeader.tsx`、`RegisterReactorDiagnosisGenUI.tsx`、Hono 网关 `index.ts` 与 Python `add_langgraph_fastapi_endpoint`）已在 **[《03-CopilotKit与AG-UI前端转Agent核心实战手册》第二章与第三章](./03-CopilotKit与AG-UI前端转Agent核心实战手册.md)** 完整给出，请直接对照敲入工程并利用 Inspector 观察每一帧 `TOOL_CALL_ARGS` 与 `STATE_DELTA`！

#### 📦 本周可视化交付产物
- 三栏式深色工业中控副驾驶前端 `frontend/` + Hono 轻量网关 `runtime-gateway/`。
- 受控 ECharts 异常预测卡 + SOP 原文页码定位溯源抽屉。

#### ✅ 本周通关自测门禁（DoD Checklist & 面试自测）
- [ ] 工具参数流式传输中途（`inProgress`）页面绝对不抛 `TypeError: Cannot read properties of undefined` 异常。
- [ ] 切换左侧设备位号后，CopilotKit Inspector 中 `agent.state.active_unit` 毫秒级同步变更。
- **💬 面试自测题**：*“Generative UI 里让大模型直接生成 HTML/React 代码渲染，和你们用的 Controlled GenUI（受控工具卡片注册）有什么本质区别？”*
  - **参考要点**：让大模型自由生成前端代码在工业控台有两大死穴——① 样式不可控且流式输出半截标签极易导致渲染崩溃；② 存在 XSS 注入与单位/红线画错的安全隐患。而 **Controlled GenUI（`useRenderToolCall`）** 遵循严格的职责分离：**前端 100% 掌控组件视觉、ECharts 坐标轴精度与安全红线逻辑，大模型只负责按 Zod Schema 填入经过后端校验的数据参数**，兼具智能灵活性与工业级 100% 确定性。

---

### 第 13 周：`useHumanInTheLoop` 车间审批闭环、大屏操控与双通道分离压测

#### 🎯 本周核心目标 & 攻克 JD 条目
- **核心目标**：全面攻克《03 手册》后三大高阶武器——落地 **`useHumanInTheLoop` 高危工单微调签批闭环**、**`useFrontendTool` 让 Agent 自动缩放主大屏曲线与高亮故障图谱节点**，并完成**高频 SCADA 数据面（WebSocket 500ms）与低频 AG-UI 控制面分离架构**的 2核4G 全栈联调压测！
- **攻克 JD 条目**：`职责 3（实时性与稳定性）`、`职责 5（收集工艺人员反馈优化模型的数据飞轮底座）`、`加分 4（OT/IT 安全交互红线）`。

#### 📅 周一至周日每日任务排期表

| 时间段 | 时长 | 学习主题与源码对比任务 | 当晚具体动手产出 |
| :--- | :---: | :--- | :--- |
| **周一晚** | 2h | 对比本地 `knowledge-llm/web/src/composables/useApproval.js`（仅能传布尔值且需掐断旧流）与 CopilotKit `useHumanInTheLoop`，实现**支持车间班长现场修改冷却水阀推荐开度（如 `85% → 78%`）并填写签批备注**的交互审批卡片 | 完成 `RegisterMesApprovalHITL.tsx` 前后端联调 |
| **周二晚** | 2h | **后端零信任安全防线与 FDE 专家反馈飞轮落库**：接收 `respond()` 回传参数后，在 FastAPI 强制执行三重校验（角色权限 RBAC + 阀门开度物理硬下限校验 + `idempotency_key` 防重放），并将 `(AI推荐值, 班长实批值, 偏差原因)` 自动写入 SQLite `hitl_feedback_flywheel` 表！ | 双击“批准”按钮压测防重生效，数据库成功记录首条“人类专家修正样本”！ |
| **周三晚** | 2h | **实操武器 ④：`useFrontendTool` 大屏联动**：注册 `focus_scada_timeline_window` 与 `highlight_interlock_graph_path` 两个客户端工具；实现当用户输入“把主图拉近看刚才异常起点并标出受影响阀门”时，中栏 ECharts 自动缩放且 `@antv/g6` 图谱节点红色闪烁！ | 录制一段“一句话指挥中控大屏图表与拓扑图同步聚焦”的惊艳交互视频 |
| **周四晚** | 2h | **实操武器 ⑤：控制面与高频数据面分离架构实现**：编写后端 FastAPI 原生 WebSocket `/ws/scada/{unit_id}` 每 500ms 回放 TEP / 高炉遥测点直推前端环形缓冲区（Ring Buffer）；前端节流器每 10 秒才将统计特征摘要同步一次 `agent.setState()` | 浏览器 Performance 面板实测：60fps 波形滚动丝滑，零 AG-UI 事件拥堵！ |
| **周五晚** | 2h | 断线与刷新极端场景测试：在 HITL 审批框弹出一半时故意刷新浏览器 `F5`，验证前端凭借 URL 中的 `threadId` 自动向后端拉回挂起状态并重新渲染待审批卡片 | 彻底攻克生产现场交接班/误刷新丢单顽疾 |
| **周六全天** | 4h | **闭环实验（上）**：编写全栈四容器 `docker-compose.prod.yml`（`Nginx 静态前端+反代 64m` + `Hono CopilotRuntime 256m` + `Python FastAPI 1280m` + `n8n 512m`），推送至 2核4G 云服务器跑通线上公网访问！ | 手机/电脑通过公网 IP 直接操控完整三栏工业智能体控制台！ |
| **周日半天** | 3h | **闭环实验（下）**：第四阶段里程碑验收——连续开启 5 个浏览器标签页同时挂着高频 WebSocket 波形并发起 AG-UI 诊断与审批，监控 2核4G `docker stats` 1 小时稳态曲线，打下 Git Tag `v1.3-phase4-done` | 产出《控制面与数据面分离压测及 2核4G 内存账本 v5》（全栈含 n8n 常驻仅 `~1,080 MB`！） |

#### 🛠️ 本周实操步骤、核心命令与代码脚手架

```bash
# 在 2核4G 云服务器上构建并启动全栈容器组，实时巡检各容器内存与 CPU 水位
cd ~/industrial-copilot-platform/deploy
docker compose -f docker-compose.prod.yml up -d --build
docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}"
```

<details>
<summary>📄 点击展开：前端高频 SCADA 数据面环形缓冲区 + 低频 AG-UI 控制面节流同步 Hook `useScadaDualPlane.ts`</summary>

```typescript
// frontend/src/hooks/useScadaDualPlane.ts
import { useEffect, useRef, useState } from "react";

export interface ScadaTick {
  ts: string;
  ti101: number;
  pi102: number;
  fic103: number;
}

const MAX_BUFFER_POINTS = 300; // 仅保留最近 300 个高频采样点，杜绝浏览器长时间运行内存泄漏

export function useScadaDualPlane(
  unitId: string,
  onSemanticSummaryThrottle: (summary: { latestTemp: number; slope5m: number }) => void
) {
  const [seriesData, setSeriesData] = useState<ScadaTick[]>([]);
  const bufferRef = useRef<ScadaTick[]>([]);
  const lastSyncTimeRef = useRef<number>(0);

  useEffect(() => {
    bufferRef.current = [];
    const wsProto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WebSocket(`${wsProto}//${window.location.host}/ws/scada/${unitId}`);

    ws.onmessage = (evt) => {
      const tick: ScadaTick = JSON.parse(evt.data);
      const buf = bufferRef.current;
      buf.push(tick);
      if (buf.length > MAX_BUFFER_POINTS) buf.shift();
      setSeriesData([...buf]);

      // 关键架构红线：高频数据直喂 ECharts，每满 10 秒才向 CopilotKit 控制面同步一次轻量统计特征！
      const now = Date.now();
      if (now - lastSyncTimeRef.current >= 10_000 && buf.length >= 10) {
        lastSyncTimeRef.current = now;
        const slope = Number(((tick.ti101 - buf[buf.length - 10].ti101) / 5).toFixed(2));
        onSemanticSummaryThrottle({ latestTemp: tick.ti101, slope5m: slope });
      }
    };

    return () => ws.close();
  }, [unitId]);

  return { seriesData };
}
```

</details>

#### 📦 本周可视化交付产物
- 全套跑通在 2核4G 公网上的四容器编排栈 + 专家反馈飞轮审计表 `hitl_feedback_flywheel`。

#### ✅ 本周通关自测门禁（DoD Checklist & 面试自测）
- [ ] 高频 WebSocket 每 500ms 刷新曲线持续 30 分钟，Chrome 内存占用稳定不涨，AG-UI 对话流零卡顿。
- [ ] 故意在审批框里输入非法阀门开度（如 `-5%` 或 `120%` 或低于硬安全下限 `10%`），后端 FastAPI 精准返回 `422` 物理安全拦截提示。
- **💬 面试自测题**：*“大模型把工具调用请求发到前端审批框后，如果有人用 Postman 伪造审批通过请求改大阀门开度怎么办？”*
  - **参考要点**：前端 UI 的 `useHumanInTheLoop` 只是**用户体验层的第一道防误触栏杆**，绝不能当作安全信任边界！真正的工业安全底线在后端 FastAPI 与 MES 适配层：① 校验当前会话 JWT 是否具备 `SHIFT_SUPERVISOR` 角色；② 硬编码校验目标设备位号在当前工艺阶段允许的物理安全包络上下限（Hard Safety Envelope）；③ 强制记录操作人 ID、原始 AI 建议值、人工修改后数值及 `idempotency_key` 进不可篡改审计日志。

---
