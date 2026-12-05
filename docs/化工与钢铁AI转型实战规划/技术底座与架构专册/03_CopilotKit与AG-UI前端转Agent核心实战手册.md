---
title: 03｜CopilotKit与AG-UI前端转Agent核心实战手册
date: 2026-12-05
category: 化工与钢铁AI转型实战规划
tags:
  - CopilotKit
  - AG-UI
  - GenerativeUI
  - 前端转Agent
  - HITL审批
description: CopilotKit v2 + AG-UI 1.0三层架构、五大核心Hook配对代码与工业高频SCADA数据双平面隔离规范
comment: false
---

# 03｜CopilotKit 与 AG-UI 1.0：前端工程师转工业 Agent 核心实战手册

> 📌 **核心重点**：
> **核心定位与阅读收益**：对于准备在 3–6 个月内切入**化工/钢铁 AI 应用工程师、Agent 开发或 FDE（前线部署工程师）**的前端研发人员而言，Python 数据清洗与 RAG 只是让你“追平”后端候选人的及格线；而 **CopilotKit（v1.91 / `/v2` API）+ AG-UI 1.0 开放协议**，则是让你将多年积累的 TypeScript、状态管理、ECharts 可视化与复杂交互经验瞬间转化为**“工业级人机协同副驾驶工作台（Copilot Workspace）”**的降维打击武器。

---

## 目录

1. [破除“套壳聊天框”执念：CopilotKit 与 AG-UI 1.0 到底是什么？](#第一章破除套壳聊天框执念copilotkit-与-ag-ui-10-到底是什么)
2. [三层解耦架构、2核4G 双拓扑与 AG-UI 事件流深度拆解](#第二章三层解耦架构2核4g-双拓扑与-ag-ui-事件流深度拆解)
3. [五大核心武器手把手实战（含前后端完整配对代码范式）](#第三章五大核心武器手把手实战含前后端完整配对代码范式)
   - [武器 ①：useAgent 双向共享状态（Shared State）](#31-武器-useagent-双向共享状态shared-state)
   - [武器 ②：三种 Generative UI 模式与工业卡片受控渲染](#32-武器-三种-generative-ui-模式与工业卡片受控渲染)
   - [武器 ③：useHumanInTheLoop 工业级高危操作安全审批红线](#33-武器-usehumanintheloop-工业级高危操作安全审批红线)
   - [武器 ④：useFrontendTool 让 Agent 直接操控中控大屏](#34-武器-usefrontendtool-让-agent-直接操控中控大屏)
   - [武器 ⑤：控制面与高频数据面分离架构及 React/Vue 技术栈选型](#35-武器-控制面与高频数据面分离架构及-reactvue-技术栈选型)
4. [本地调试神器 Inspector 与工业私有化防坑核对单](#第四章本地调试神器-inspector-与工业私有化防坑核对单)

---

## 第一章：破除“套壳聊天框”执念：CopilotKit 与 AG-UI 1.0 到底是什么？

### 1.1 为什么工业现场根本不需要“网页版 ChatGPT”？

在化工厂 DCS 中控室或钢铁厂高炉/连铸主控室里，值班长与工艺工程师每天面对的是密密麻麻的传感器位号（如反应釜温度 `TI-101`、紧急切断阀 `XV-102`、高炉热风压差 `DPI-204`）和秒级跳动的趋势曲线。

如果你在面试中端出一个传统的“左侧历史会话列表 + 中间 Markdown 聊天气泡 + 底部输入框”的问答网页，懂业务的面试官会立刻追问三个致命问题：

1. **上下文割裂（Context Blindness）**：操作员已经在左侧大屏点开了 `R-101` 聚合反应釜的报警曲线，难道还要在右侧聊天框里手动敲字“你好，请帮我查一下 R-101 反应釜现在 186.4℃ 是怎么回事”？
2. **表达低效（Text-only Bottleneck）**：当反应釜存在飞温风险时，大模型吐出 800 字长篇大论的 Markdown 文本，夜班操作员根本来不及逐字阅读——他们需要的是**一眼看懂的“温压预测叠加上下限卡片 + HAZOP 规程高亮条款卡”**。
3. **安全失控（Uncontrolled Execution）**：工业生产第一铁律是**绝对不允许大模型未经人工核准直接改写 PLC/DCS 设定值或自动派发 MES 停机检修工单**。纯聊天框怎么实现“推理到一半精准挂起 → 弹窗让班长微调开度参数 → 点击批准后沿着原 LangGraph 断点继续往下走”？

**CopilotKit（MIT 开源协议）+ AG-UI 1.0（Agent–User Interaction Protocol）正是为了彻底解决这三个工程痛点而生。** 它不是一个单纯画聊天气泡的 UI 组件库，而是一套**连接“前端业务应用界面”与“后端有状态 Agent 状态机（如 Python LangGraph）”的全栈双向交互运行时与标准协议栈**。

---

### 1.2 深度源码对标：手搓 SSE vs `knowledge-llm` 静态聊天页 vs CopilotKit

为了让你直观感受到代际差异，我们直接拿本地参考项目 **`knowledge-llm`（基于 Yuxi-Know v0.6.0，Vue 3 + FastAPI + LangGraph v1）** 的真实前端源码来做解剖对比。

当你打开 `knowledge-llm/web/src/` 阅读其智能体对话实现时，你会发现一套非常典型且沉重的“传统手搓流式聊天架构”：

- **视图层（`web/src/views/AgentView.vue` + `components/AgentChatComponent.vue`）**：639 行的独立全屏聊天页，只管理对话配置下拉框、历史会话侧边栏和输入框，与外部业务大屏没有任何双向业务状态（Shared State）通道。
- **流解析层（`web/src/composables/useAgentRunStream.js`）**：整整 **359 行**手写底层胶水代码！通过 `response.body.getReader()` + `TextDecoder` 逐行切分 `\n`，手动识别 `event:` 与 `data:`，还要手写 `parseRunSeq`（用 `BigInt` 比较 `major-minor` 序列号防重）以及 `localStorage` 缓存 `active_run:${threadId}` 处理断线续订。
- **人工审批层（`web/src/composables/useApproval.js` + `components/HumanApprovalModal.vue`）**：**169 行**命令式状态拼装！手动用字符串匹配 `normalized === 'approve' || normalized === 'true'`，审批提交时不得不先执行 `threadState.streamAbortController.abort()` 掐断旧流，再手工拼装 `requestBody.approved` 重新发请求拉流。
- **工具卡片层（`web/src/components/ToolCallingResult/`）**：每新增一种工具结果展示，都要在消息循环里写死 `if/else` 组件映射，缺少前后端统一的 Schema 契约校验，也无法让后端 Agent 反向驱动前端图表缩放。

下面这张全景对比表，清晰揭示了为什么从“手搓 SSE”升级到“CopilotKit + AG-UI 1.0”是你作为前端转型工业 Agent 的最强外挂：

| 核心工程维度 | 传统手搓 `fetch` + SSE 流 | `knowledge-llm` 现有实现（Vue3 手写流封装） | Vercel AI SDK（`useChat`） | **CopilotKit (v1.91 / v2) + AG-UI 1.0** |
| :--- | :--- | :--- | :--- | :--- |
| **产品形态定位** | 纯文本流式问答框 | 独立全屏知识库问答页（`AgentView.vue`） | Next.js / TS 全栈对话与轻量工具卡片 | **嵌入式工业副驾驶工作台（Copilot Workspace）** |
| **流协议标准化** | 各写各的自定义 JSON 字段，换后端框架前端全废 | 自定义 Redis RunSeq + SSE 私有事件格式（359 行手写解析） | 绑定 Vercel Data Stream 协议，对接 Python 需自写转换层 | **开放标准 AG-UI 1.0**：16+ 种严格类型事件，无缝对接 Python LangGraph / CrewAI / PydanticAI |
| **双向状态同步（Shared State）** | 无，只能每次把整个页面状态塞进 Prompt 文本 | 无，前后端仅通过对话消息与静态 `agent_config_id` 通信 | 无原生双向 JSON Patch 状态机同步 | **原生 `useAgent`**：基于 `STATE_SNAPSHOT` + `STATE_DELTA`（RFC 6902 JSON Patch）前后端实时双写同步 |
| **生成式界面（Generative UI）** | 靠正则抠 Markdown 代码块，流式半截 JSON 极易报错崩溃 | 手工维护 `ToolCallingResult` 静态映射，无流式骨架参数校验 | 支持 Zod Tool 映射 React 组件，但无跨端声明式规范 | **三模合一**：受控组件注册（`useRenderTool`）+ 声明式 `A2UI 1.0` + 开放沙箱 `MCP Apps` |
| **人机回环（HITL 安全审批）** | 需自建挂起表、状态轮询与恢复路由 | 手写 `useApproval.js` 中断旧流并重发布尔值，难扩展复杂表单微调 | 需手写客户端 Tool + `addToolResult` 多步拼接 | **一等公民 `useHumanInTheLoop`**：自动挂起流、渲染可编辑参数审批单、调用 `respond(adjustedData)` 原地恢复 LangGraph |
| **操控前端视图（Frontend Tools）** | 需前后端私定暗号指令字符串 | 不支持 Agent 主动操控宿主页面图表或路由 | 客户端 Tool Calling | **`useFrontendTool`**：Agent 直接按 Zod 契约调用前端函数（缩放 ECharts、高亮故障传感器） |
| **全链路联调排障** | 打开 Chrome Network 肉眼盯原始文本块 | 翻看 `console.warn` 与后端 `docker logs` | 基础状态查看 | **内置 `CopilotKit Inspector`**：页面悬浮窗实时透视 AG-UI 事件时间线、State Diff 与工具入参 |

> 💡 **实战提示**：
> **面试高分表达策略**：当面试官问起你的项目经历时，你可以直接亮出这一对比——*“我在研读开源知识库平台 `Yuxi-Know (knowledge-llm)` 时发现，传统手写 `ReadableStream` 解析与硬编码审批弹窗在独立问答页尚可应付，但在化工反应釜与钢铁高炉中控台场景下，无法优雅解决设备上下文实时感知、流式诊断卡受控渲染与高危工单参数微调恢复。因此我在双旗舰项目中引入了开放协议 **AG-UI 1.0 + CopilotKit v2**，把前后端胶水代码砍掉 70%，并将前端交互层打造成了强类型安全边界。”*

---

### 1.3 CopilotKit 四层生态版图与 v1.91 / `/v2` API 演进说明

截至最新稳定生态（`v1.50+` 引入并在 `v1.91` 持续完善的 `/v2` 核心包路径），CopilotKit 已形成清晰的四层架构。对于 **2核4G 云服务器部署**与**工厂物理隔离内网（Air-gapped LAN）交付**，我们只需精准取用前两层 **100% MIT 开源核心**，零商业授权费用、零外网强依赖：

1. **第一层：开放协议底座（AG-UI 1.0 + A2UI 1.0）**
   - `ag-ui-protocol`（Python PyPI）与 `@ag-ui/core` / `@ag-ui/client`（npm）：MIT 开源标准，定义了前后端通信的 JSON Schema 与 SSE 编码器，彻底消除厂商锁定。
2. **第二层：全栈核心 SDK（我们的主力武器库，MIT 开源）**
   - 前端：`@copilotkit/react-core`（推荐直接从 `@copilotkit/react-core/v2` 导入新一代编程式 Hooks：`CopilotKitProvider`、`useAgent`、`useRenderTool`、`useRenderToolCall`、`useHumanInTheLoop`、`useFrontendTool`）以及多框架适配包 `@copilotkit/vue`。
   - 运行时网关：`@copilotkit/runtime`（含 `/v2` 与 `@copilotkit/runtime/langgraph` 的 `LangGraphHttpAgent`）。
   - Python 桥接：`copilotkit` + `ag-ui-langgraph`（提供 `CopilotKitState`、`LangGraphAGUIAgent` 与 `add_langgraph_fastapi_endpoint`）。
3. **第三层：CopilotKit Intelligence（云端托管/商业增强层——2核4G 阶段不依赖）**
   - 提供商业版跨端流托管与自动记忆分析；在我们的工业架构中，直接用 Python 后端本地的 **`AsyncSqliteSaver`（SQLite Checkpointer）** 即可免费、轻量、可控地实现会话断点持久化！
4. **第四层：标杆参考应用（OpenBot 等）**
   - 作为复杂多栏协同布局的 UI 设计参考，无需部署。

---

### 1.4 工业智能体开放协议黄金三角：MCP + A2A + AG-UI

在架构设计评审中，把 **MCP、A2A、AG-UI、A2UI** 四个高频缩写放在一张图里讲清楚各自边界，能瞬间展现你的高级架构师视野：

```mermaid
flowchart TB
    User["车间班长 / 工艺工程师 (浏览器中控大屏)"]

    subgraph FrontendLayer["前端交互边界 (React 19 + ECharts + AntV G6)"]
        CK["CopilotKit v2 SDK (useAgent / HITL / GenUI)"]
        A2UIRenderer["A2UI Catalog 声明式组件映射器"]
    end

    subgraph AgentCore["工业认知中枢 (Python FastAPI + LangGraph)"]
        MainAgent["主控诊断智能体 (ChemGuard / SteelTwin)"]
        PeerAgent["排产优化协同子智能体 (Scheduling SubAgent)"]
    end

    subgraph IndustrialTools["工业左脑与数据源 (确定性计算与存储层)"]
        TS["DCS/SCADA 时序清洗与 ONNX 预测服务"]
        RAG["Hybrid RAG (BM25 + 稠密向量 + Metadata 硬过滤)"]
        KG["轻量设备联锁知识图谱 (NetworkX + SQLite)"]
        MES["模拟 MES 幂等工单与排产接口"]
    end

    User <-->|"人机可视交互与参数微调"| CK
    CK <-->|"AG-UI 1.0 协议 (SSE / STATE_DELTA / INTERRUPT) ｜ 承载 GenUI 或 A2UI 1.0"| MainAgent
    CK -.->|"解析 A2UI JSON 树"| A2UIRenderer
    MainAgent <-->|"A2A 协议 (跨异构智能体任务委派与协商)"| PeerAgent
    MainAgent <-->|"MCP 协议 (Model Context Protocol 标准化工具调用)"| TS
    MainAgent <-->|"MCP 协议"| RAG
    MainAgent <-->|"MCP 协议"| KG
    MainAgent <-->|"MCP 协议 (仅限 HITL 审批通过后写入)"| MES
```

- **MCP（南北向·向下）**：管的是 **Agent ↔ 工具与工业数据源**（怎么标准地查时序特征、查 SOP 知识库、发 MES 工单）。
- **A2A（东西向·横向）**：管的是 **Agent ↔ Agent**（主控安全诊断 Agent 发现连铸拉速异常后，如何与排产调度子 Agent 协商重排炉次）。
- **AG-UI 1.0（南北向·向上）**：管的是 **Agent ↔ 前端人类用户**（怎么把思考步骤、增量状态补丁、工具卡片与审批挂起实时推给浏览器，并把人类的决策传回状态机）。
- **AG-UI 与 A2UI 的关系**：**AG-UI 是“高铁轨道与车厢调度协议”（传输层）**，而 **A2UI 1.0 是车厢里装载的一种“跨平台家具组装图纸”（声明式 UI 描述 JSON）**。

---

## 第二章：三层解耦架构、2核4G 双拓扑与 AG-UI 事件流深度拆解

### 2.1 CopilotKit 标准三层解耦架构全景

下图展示了前端组件、中间网关与 Python LangGraph 智能体之间的标准职责切分：

```mermaid
flowchart LR
    subgraph L1["Layer 1: 浏览器前端交互层"]
        direction TB
        P1["CopilotKitProvider (全局上下文与鉴权 Header)"]
        P2["useAgent (读写 Shared State 与运行状态)"]
        P3["useRenderTool / useRenderToolCall (受控工业卡片)"]
        P4["useHumanInTheLoop (高危写操作挂起审批)"]
        P5["useFrontendTool (大屏图表缩放与位号高亮)"]
    end

    subgraph L2["Layer 2: CopilotRuntime 网关层 (可选收敛)"]
        direction TB
        R1["Hono / Express / Next.js Route Handler"]
        R2["CopilotRuntime 实例 (多智能体注册路由)"]
        R3["LangGraphHttpAgent 桥接适配器"]
        R4["JWT 校验 / API Key 隐藏 / 审计日志中间件"]
    end

    subgraph L3["Layer 3: Python 工业智能体后端"]
        direction TB
        B1["FastAPI + add_langgraph_fastapi_endpoint"]
        B2["LangGraphAGUIAgent 协议包装器"]
        B3["StateGraph (CopilotKitState + 业务字段)"]
        B4["AsyncSqliteSaver (SQLite 断点持久化)"]
    end

    L1 <-->|"HTTP POST RunAgentInput ｜ SSE AG-UI 1.0 Typed Events"| L2
    L2 <-->|"容器内网高速转发 ｜ http://python-agent:8000/copilotkit"| L3
```

### 2.2 2核4G 云服务器实战双拓扑：标准双跳 vs 极简直连

在 **2 vCPU / 4 GB RAM（扣除系统与 Docker 底噪后净可用内存约 `3,400–3,600 MB`）** 的个人学习与 POC 演示服务器上，每一兆内存都要精打细算。你可以根据场景自由切换以下两种部署拓扑：

| 对比项 | 拓扑 A：轻量双运行时（Hono/Express `CopilotRuntime` + Python FastAPI） | 拓扑 B：单后端 AG-UI 直连（Vite React SPA 直连 Python FastAPI） |
| :--- | :--- | :--- |
| **容器进程组成** | `Nginx (~40MB)` + `Node Hono Runtime (~130MB)` + `Python FastAPI (~700MB)` | `Nginx (~40MB)` + `Python FastAPI (~700MB)`（**零 Node 常驻进程**） |
| **常驻总内存占用** | **`~870 MB`**（远低于 3.4GB 可用上限，安全余量 `> 2.5 GB`） | **`~740 MB`**（再省 `130–250 MB`，安全余量 `> 2.7 GB`） |
| **核心优势** | 100% 兼容 CopilotKit 官方全部 v2 Hooks、多 Agent 聚合路由与 Inspector 调试浮层 | 部署极简，彻底砍掉生产环境 Node.js 容器，最契合传统化工厂纯 Python 运维习惯 |
| **推荐阶段** | **W12–W15 主力开发调试与双旗舰作品集默认推荐架构** | 客户现场严禁部署 Node.js 运行时，或同机混部更多离线任务时的降本备选 |

<details>
<summary>📄 点击展开：拓扑 A（Hono 极轻网关 + Python FastAPI LangGraph）完整配对启动脚手架</summary>

```typescript
// [网关层] runtime-gateway/src/index.ts (基于 Hono，常驻内存仅 ~120MB，比 Next.js 省一半内存)
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import {
  CopilotRuntime,
  copilotRuntimeNodeHttpEndpoint,
  ExperimentalEmptyAdapter,
} from "@copilotkit/runtime";
import { LangGraphHttpAgent } from "@copilotkit/runtime/langgraph";

const app = new Hono();
app.use("/api/*", cors());

// 注册化工与钢铁两个后端 Python LangGraph 智能体
const runtime = new CopilotRuntime({
  agents: {
    chemguard_agent: new LangGraphHttpAgent({
      url: process.env.PYTHON_AGENT_URL || "http://127.0.0.1:8000/copilotkit/chemguard",
    }),
    steeltwin_agent: new LangGraphHttpAgent({
      url: process.env.STEEL_AGENT_URL || "http://127.0.0.1:8000/copilotkit/steeltwin",
    }),
  },
});

// 使用 ExperimentalEmptyAdapter 表示网关本身不直接调 LLM，全部推理交由下游 Python LangGraph 负责
const serviceAdapter = new ExperimentalEmptyAdapter();

app.all("/api/copilotkit/*", async (c) => {
  const handler = copilotRuntimeNodeHttpEndpoint({
    endpoint: "/api/copilotkit",
    runtime,
    serviceAdapter,
  });
  return handler(c.req.raw);
});

serve({ fetch: app.fetch, port: 4000 }, (info) => {
  console.log(`[CopilotRuntime Gateway] Listening on http://0.0.0.0:${info.port}`);
});
```

```python
# [后端层] backend/app/main.py (Python 3.12 + FastAPI + LangGraph + CopilotKit AG-UI)
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from langgraph.checkpoint.sqlite.aio import AsyncSqliteSaver
from copilotkit import LangGraphAGUIAgent
from ag_ui_langgraph import add_langgraph_fastapi_endpoint

from app.agents.chemguard_graph import build_chemguard_workflow

@asynccontextmanager
async def lifespan(app: FastAPI):
    # 使用 SQLite 异步持久化 Checkpointer，2核4G 零外部数据库内存开销！
    async with AsyncSqliteSaver.from_conn_string("./data/checkpoints.sqlite") as saver:
        compiled_graph = build_chemguard_workflow().compile(checkpointer=saver)
        chemguard_agent = LangGraphAGUIAgent(
            name="chemguard_agent",
            description="化工反应釜温压异常归因、SOP 溯源与联锁工单协同智能体",
            graph=compiled_graph,
        )
        add_langgraph_fastapi_endpoint(
            app=app,
            agent=chemguard_agent,
            path="/copilotkit/chemguard",
        )
        yield

app = FastAPI(title="Industrial Agent Backend", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {"status": "ok", "mode": "2c4g-optimized"}
```

</details>

---

### 2.3 AG-UI 1.0 协议帧解剖与工业联锁排查全时序图

理解 AG-UI 1.0 的底层报文，你在遇到任何流式卡顿或状态不同步时都能在 3 分钟内定位根因。

#### 1. 前端上行请求体：`RunAgentInput`
每当操作员发送消息、触发运行或点击 HITL 审批恢复时，前端向后端 POST 一个标准化的 `RunAgentInput` JSON：
- `threadId`（`string`）：对应班次/工单会话线程 ID，与后端 `AsyncSqliteSaver` 的 `thread_id` 一一绑定。
- `runId`（`string`）：单次推理追踪 ID，直接透传给 `Langfuse` 做全链路延迟审计。
- `state`（`object`）：**前端此刻的共享状态快照**（例如 `{ active_unit: { unit_id: "R-101", mode: "AUTO" } }`）。
- `messages`（`Message[]`）：历史消息列表（包含上一轮人工审批 `useHumanInTheLoop` 回传的 `ToolMessage` 结果）。
- `tools`（`ToolDefinition[]`）：前端通过 `useFrontendTool` 与 `useHumanInTheLoop` 动态声明的工具 JSON Schema，后端大模型可感知并决定是否调用它们！
- `context`（`ContextItem[]`）：只读环境信息（如当前登录角色 `"role": "SHIFT_SUPERVISOR"`）。

#### 2. 后端下行 SSE 五大事件家族（Typed Event Stream）

| 事件分类 | 标准事件名称 (`type`) | 核心载荷字段 | 前端 UI 响应行为 |
| :--- | :--- | :--- | :--- |
| **1. 生命周期与节点步进** | `RUN_STARTED` / `RUN_FINISHED` / `RUN_ERROR`<br>`STEP_STARTED` / `STEP_FINISHED` | `threadId`, `runId`, `stepName` | 顶部展示实时推理进度条：`[✓ 读取 DCS 特征] → [⟳ 检索 HAZOP 联锁表] → [ 待生成建议]` |
| **2. 推理思维链透明化** | `REASONING_START` / `REASONING_MESSAGE_CONTENT` / `REASONING_END` | `messageId`, `delta` | 可折叠渲染 DeepSeek-R1 推理过程（供工艺工程师审计推导逻辑，取代已废弃的 `THINKING_*`） |
| **3. 流式文本消息** | `TEXT_MESSAGE_START` / `TEXT_MESSAGE_CONTENT` / `TEXT_MESSAGE_END` | `messageId`, `role`, `delta` | 丝滑打字机渲染结构化分析结论 |
| **4. 工具调用与卡片驱动** | `TOOL_CALL_START` / `TOOL_CALL_ARGS` / `TOOL_CALL_END` / `TOOL_CALL_RESULT` | `toolCallId`, `toolCallName`, `delta` | 边流式接收参数边渲染 `Controlled GenUI` 骨架屏，或唤醒前端 `HITL` / `FrontendTool` |
| **5. 状态快照与增量补丁** | `STATE_SNAPSHOT` / `STATE_DELTA` | `snapshot` 或 RFC 6902 `delta` 数组 | 如 `[{"op": "replace", "path": "/risk_level", "value": "CRITICAL"}]`，极低带宽局部更新前端面板 |

#### 3. 反应釜超温联锁排查全链路时序图

```mermaid
sequenceDiagram
    autonumber
    actor Op as 车间值班长
    participant UI as 前端中控台 (React + CopilotKit v2)
    participant GW as CopilotRuntime / AG-UI 通道
    participant LG as Python FastAPI + LangGraph
    participant MES as 模拟 MES 工单服务 (幂等校验)

    Op->>UI: 在左侧设备树点击切换至 "R-101 聚合反应釜"
    Note over UI: agent.setState({ active_unit: "R-101" }) 本地更新就绪

    Op->>UI: 点击快捷诊断："排查当前温升过快原因并给处置建议"
    UI->>GW: POST RunAgentInput (携带 threadId + state.active_unit="R-101" + 前端工具声明)
    GW->>LG: 转发执行请求并恢复 SQLite Checkpoint

    LG-->>UI: SSE: RUN_STARTED + STEP_STARTED("ml_anomaly_check")
    Note over LG: 调用 IsolationForest + ONNX LSTM 测算未来 10 分钟预测峰值 194.2℃
    LG-->>UI: SSE: STATE_DELTA (op="replace", path="/risk_level", value="P1_HIGH")

    LG-->>UI: SSE: STEP_STARTED("hybrid_rag_kg_lookup")
    Note over LG: 混搜 SOP + 查询 SQLite 图谱: TI-101 超温 -> 联锁阀 XV-102 & 冷却阀 FIC-103
    LG-->>UI: SSE: TOOL_CALL_START ("render_reactor_diagnosis_card")
    LG-->>UI: SSE: TOOL_CALL_ARGS (流式推送预测序列、异常Z-Score与SOP条款原文)
    LG-->>UI: SSE: TOOL_CALL_END
    Note over UI: useRenderTool 渲染 ECharts 预测趋势卡 + SOP 高亮溯源卡

    LG-->>UI: SSE: TOOL_CALL_START ("approve_cooling_and_workorder")
    LG-->>UI: SSE: TOOL_CALL_ARGS ({ valve: "FIC-103", targetOpening: 85, priority: "P1" })
    LG-->>UI: SSE: RUN_FINISHED (智能体挂起等待人工回传 ToolResult / Interrupt Resume)

    Note over Op,UI: useHumanInTheLoop 弹出高危操作审批框
    Op->>UI: 将冷却水开度从 85% 微调为 80%，填写备注并点击【批准下发】
    UI->>GW: POST RunAgentInput (携带 ToolResult: { approved: true, targetOpening: 80, idempotencyKey })
    GW->>LG: 唤醒原 threadId 断点继续执行下游节点

    LG->>MES: POST /api/v1/mes/workorders (二次校验 JWT 角色 + 物理开度<=100% + 幂等键)
    MES-->>LG: 200 OK (工单号 WO-20261205-01)
    LG-->>UI: SSE: TEXT_MESSAGE_CONTENT ("已按您核准的 80% 开度生成一级工单 WO-20261205-01")
    LG-->>UI: SSE: RUN_FINISHED
```

---

## 第三章：五大核心武器手把手实战（含前后端完整配对代码范式）

> 📝 **补充说明**：
> 以下五大武器代码范式全部基于 **React 19 + TypeScript + Zod + `@copilotkit/react-core/v2`** 与 **Python 3.12 + FastAPI + LangGraph v1 + Pydantic v2** 编写，可直接复制到你的第 12–14 周旗舰项目 `ChemGuard Copilot` 与 `SteelTwin OpsAgent` 中运行。

---

### 3.1 武器 ①：`useAgent` 双向共享状态（Shared State）

#### 业务痛点与解决机制
在工业控制台里，操作员频繁在 **`R-101`（聚合釜）**、**`R-102`（精制釜）** 或 **`BF-02`（2号高炉）** 之间切换视角。
- **正向同步（前端 → 后端）**：前端点击设备 Tab 时调用 `agent.setState(...)`，后端 LangGraph 节点直接从 `state["active_unit"]` 读取设备位号、当前批次号与实时快照指标，操作员只需输入“为什么现在压差这么高？”即可精准定位。
- **反向同步（后端 → 前端）**：后端 LangGraph 在完成多跳图谱推理后，直接更新状态中的 `recommended_checklist`（排查清单）和 `risk_level`，前端顶部警示灯与右侧辅助核查表通过 `STATE_DELTA` 实时自动刷新，无需解析自然语言！

#### 前后端完整配对代码

```python
# [后端 Python] backend/app/agents/state.py
from typing import Literal
from pydantic import BaseModel, Field
from copilotkit import CopilotKitState

class ActiveUnitContext(BaseModel):
    unit_id: str = Field(description="当前选中的工业设备位号，如 R-101 或 BF-02")
    industry_type: Literal["chemical", "steel"] = Field(default="chemical")
    batch_or_heat_no: str = Field(description="当前反应批次号或高炉炉次号，如 BATCH-2612A")
    pv_temp_c: float = Field(description="前端当前可视时间窗最新温度测量值 PV (℃)")
    sv_temp_c: float = Field(description="当前工艺配方温度设定值 SV (℃)")

class ChecklistItem(BaseModel):
    step_id: str
    description: str
    verified: bool = False

class IndustrialAgentState(CopilotKitState):
    """继承 CopilotKitState（内置 messages 与 copilotkit 元信息），扩展双向同步业务字段"""
    active_unit: ActiveUnitContext | None = None
    risk_level: Literal["NORMAL", "WARNING", "P1_CRITICAL"] = "NORMAL"
    recommended_checklist: list[ChecklistItem] = []
```

```python
# [后端 Python] backend/app/agents/nodes.py —— 节点读取前端状态并反向推送增量补丁
from langchain_core.runnables import RunnableConfig
from copilotkit.langgraph import copilotkit_emit_state
from app.agents.state import IndustrialAgentState

async def assess_unit_risk_node(state: IndustrialAgentState, config: RunnableConfig):
    unit = state.get("active_unit")
    if not unit:
        return {"risk_level": "NORMAL"}

    # 计算 PV - SV 偏差（化工/冶金核心过程控制指标）
    temp_deviation = unit["pv_temp_c"] - unit["sv_temp_c"]
    new_risk = "P1_CRITICAL" if temp_deviation >= 8.0 else ("WARNING" if temp_deviation >= 4.0 else "NORMAL")

    checklist = [
        {"step_id": "CHK-1", "description": f"核对 {unit['unit_id']} 夹套冷却水进水压力 PI-104 是否低于 0.35MPa", "verified": False},
        {"step_id": "CHK-2", "description": f"比对同釜双支热电偶 TI-101A/B 温差是否小于 1.5℃（排除仪表漂移）", "verified": False},
    ] if new_risk != "NORMAL" else []

    # 立即向前端流式发射 STATE_DELTA，不等整个图跑完，前端警示灯即可毫秒级变色！
    await copilotkit_emit_state(config, {
        "risk_level": new_risk,
        "recommended_checklist": checklist,
    })

    return {
        "risk_level": new_risk,
        "recommended_checklist": checklist,
    }
```

```tsx
// [前端 React] frontend/src/components/UnitSwitcherHeader.tsx
import React from "react";
import { useAgent } from "@copilotkit/react-core/v2";

interface ActiveUnit {
  unit_id: string;
  industry_type: "chemical" | "steel";
  batch_or_heat_no: string;
  pv_temp_c: number;
  sv_temp_c: number;
}

interface ChecklistItem {
  step_id: string;
  description: string;
  verified: boolean;
}

interface IndustrialSharedState {
  active_unit: ActiveUnit | null;
  risk_level: "NORMAL" | "WARNING" | "P1_CRITICAL";
  recommended_checklist: ChecklistItem[];
}

const PRESET_UNITS: ActiveUnit[] = [
  { unit_id: "R-101", industry_type: "chemical", batch_or_heat_no: "BATCH-2612A", pv_temp_c: 189.2, sv_temp_c: 180.0 },
  { unit_id: "BF-02", industry_type: "steel", batch_or_heat_no: "HEAT-8809", pv_temp_c: 1185.0, sv_temp_c: 1180.0 },
];

export const UnitSwitcherHeader: React.FC = () => {
  const { agent, isRunning } = useAgent<IndustrialSharedState>({
    agentId: "chemguard_agent",
  });

  const currentUnit = agent.state?.active_unit;
  const riskLevel = agent.state?.risk_level ?? "NORMAL";
  const checklist = agent.state?.recommended_checklist ?? [];

  const handleSelectUnit = (unit: ActiveUnit) => {
    // 一行代码同步给后端 LangGraph 状态机！
    agent.setState({
      ...agent.state,
      active_unit: unit,
    });
  };

  const toggleChecklistItem = (stepId: string) => {
    agent.setState({
      ...agent.state,
      recommended_checklist: checklist.map((item) =>
        item.step_id === stepId ? { ...item, verified: !item.verified } : item
      ),
    });
  };

  return (
    <div className="p-4 bg-slate-900 text-slate-100 rounded-xl border border-slate-700 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {PRESET_UNITS.map((u) => (
            <button
              key={u.unit_id}
              onClick={() => handleSelectUnit(u)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                currentUnit?.unit_id === u.unit_id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {u.unit_id} ({u.industry_type === "chemical" ? "聚合釜" : "2号高炉"})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400">
            {isRunning ? "● Agent 正在推演联锁链路..." : "○ 待命监听中"}
          </span>
          <span
            className={`px-2.5 py-1 rounded text-xs font-bold ${
              riskLevel === "P1_CRITICAL"
                ? "bg-red-600 text-white animate-pulse"
                : riskLevel === "WARNING"
                ? "bg-amber-500 text-slate-950"
                : "bg-emerald-600 text-white"
            }`}
          >
            风险等级：{riskLevel}
          </span>
        </div>
      </div>

      {/* 后端 Agent 通过 STATE_DELTA 自动推入的现场核查清单，操作员勾选结果同样实时回传后端 */}
      {checklist.length > 0 && (
        <div className="bg-slate-800/80 p-3 rounded-lg border border-amber-500/40">
          <div className="text-xs font-semibold text-amber-400 mb-2">
            AI 实时生成的现场仪表核查项（勾选后自动同步至 Agent 推理上下文）：
          </div>
          {checklist.map((item) => (
            <label key={item.step_id} className="flex items-center gap-2 text-sm py-1 cursor-pointer">
              <input
                type="checkbox"
                checked={item.verified}
                onChange={() => toggleChecklistItem(item.step_id)}
              />
              <span className={item.verified ? "line-through text-slate-400" : ""}>
                [{item.step_id}] {item.description}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};
```

---

### 3.2 武器 ②：三种 Generative UI 模式与工业卡片受控渲染

CopilotKit 支持三种不同控制粒度的生成式界面（Generative UI）范式。在工业生产场景中，选对模式直接决定系统的**安全性与可维护性**：

```mermaid
flowchart TD
    Root["Agent 需要向操作员输出可视化界面"] --> Q1{"界面结构与安全等级？"}
    Q1 -->|"核心诊断卡：温压预测曲线 / SOP 条款溯源 / 联锁矩阵"| M1["模式 1：Controlled GenUI (受控生成式 UI) ｜ useRenderToolCall 注册强类型 React 组件"]
    Q1 -->|"动态组合表单：不同机组的交接班点检单 / 多指标汇总看板"| M2["模式 2：Declarative GenUI (A2UI 1.0) ｜ 后端下发 JSON 组件树 + 前端白名单 Catalog 映射"]
    Q1 -->|"第三方外部生态插件：非核心临时数据探索小工具"| M3["模式 3：Open-ended GenUI (MCP Apps) ｜ 外部 MCP 返回 HTML/JS 并在受限 sandbox iframe 隔离渲染"]
```

#### 重点实操 A：`Controlled GenUI`（`useRenderTool` / `useRenderToolCall`）渲染 ECharts 反应釜异常卡与 SOP 溯源卡

- **`useRenderToolCall` vs `useRenderTool` 选型细则**：
  - 当工具**由后端 Python LangGraph 定义并执行**（如后端查询完 ONNX 时序预测结果与 Hybrid RAG 条款后，将结构化结果作为工具调用/结果流下发），前端只需**只读监听并把工具调用渲染成精美卡片**时，使用 `useRenderToolCall`（或只声明 `name` + `parameters` + `render` 的 `useRenderTool`）。
  - 注意处理 `status` 的三个生命周期状态：`"inProgress"`（参数正在流式传输，展示脉冲骨架屏防闪烁）→ `"executing"`（后端工具正在计算）→ `"complete"`（完整渲染 ECharts 预测趋势与可点击 SOP 页码锚点）。

```python
# [后端 Python] backend/app/agents/tools.py —— 后端执行左脑预测 + 右脑 RAG 后返回结构化载荷
from langchain_core.tools import tool
from pydantic import BaseModel, Field

class SopCitation(BaseModel):
    doc_title: str = Field(description="规程文件标准名称，如《聚合车间 R-101 安全操作规程 v3.2》")
    clause_id: str = Field(description="条款编号，如 第 4.3.2 条")
    page_no: int = Field(description="PDF 原始页码")
    highlight_quote: str = Field(description="命中的规程原文关键句（严禁篡改）")

@tool
async def diagnose_reactor_anomaly(unit_id: str, lookback_minutes: int = 30) -> dict:
    """当需要排查反应釜温度/压力异常并展示预测趋势与 SOP 规程溯源卡片时调用此工具。"""
    # 实操中此处调用 Phase 2 的 ONNX LSTM 推理服务 + Phase 3 的 Hybrid RAG 检索器
    return {
        "unit_id": unit_id,
        "anomaly_score": 0.91,
        "interlock_tag": "SIS-102 (釜温高高联锁 ≥ 195.0℃)",
        "timestamps": ["20:40", "20:45", "20:50", "20:55(当前)", "21:00(预测)", "21:05(预测)"],
        "actual_temps": [180.2, 182.6, 185.9, 189.2, None, None],
        "predicted_temps": [None, None, None, 189.2, 192.8, 195.6],
        "upper_limit": 195.0,
        "citation": {
            "doc_title": "《聚合车间 R-101 工艺安全操作规程 (2026现行版)》",
            "clause_id": "第 5.2.1 条（放热失控早期干预）",
            "page_no": 18,
            "highlight_quote": "当 TI-101 连续 10 分钟温升斜率 > 0.6℃/min 且逼近 190℃ 时，严禁盲目切断搅拌，应立即将夹套冷却水调节阀 FIC-103 开度提至 75%~85%，并核查引发剂滴加泵是否联锁停泵。"
        }
    }
```

```tsx
// [前端 React] frontend/src/components/genui/ReactorDiagnosisGenUI.tsx
import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";
import { useRenderToolCall } from "@copilotkit/react-core/v2";

export const RegisterReactorDiagnosisGenUI: React.FC<{
  onOpenPdfPage?: (docTitle: string, pageNo: number) => void;
}> = ({ onOpenPdfPage }) => {
  useRenderToolCall({
    name: "diagnose_reactor_anomaly",
    render: ({ status, args, result }) => {
      // 1. 流式接收参数或后端计算中：展示工业级脉冲骨架屏，杜绝 JSON 半截报错
      if (status === "inProgress" || status === "executing" || !result) {
        return (
          <div className="my-2 p-4 rounded-xl bg-slate-900 border border-blue-500/40 animate-pulse text-slate-300 text-sm">
            正在拉取 {args?.unit_id ?? "目标机组"} 最近 {args?.lookback_minutes ?? 30} 分钟 DCS 波形、ONNX 预测曲线及现行 SOP 条款...
          </div>
        );
      }

      // 2. 计算完成：渲染 ECharts 实测+预测双曲线叠加硬联锁红线 + SOP 原文溯源卡
      const chartOption = {
        backgroundColor: "transparent",
        tooltip: { trigger: "axis" },
        legend: { data: ["DCS 实测釜温", "LSTM 预测釜温"], textStyle: { color: "#cbd5e1" } },
        grid: { top: 32, right: 20, bottom: 24, left: 45 },
        xAxis: { type: "category", data: result.timestamps, axisLabel: { color: "#94a3b8" } },
        yAxis: { type: "value", min: 175, max: 200, axisLabel: { color: "#94a3b8", formatter: "{value}℃" } },
        series: [
          {
            name: "DCS 实测釜温",
            type: "line",
            data: result.actual_temps,
            smooth: true,
            lineStyle: { width: 3, color: "#38bdf8" },
          },
          {
            name: "LSTM 预测釜温",
            type: "line",
            data: result.predicted_temps,
            smooth: true,
            lineStyle: { width: 3, type: "dashed", color: "#f97316" },
            markLine: {
              silent: true,
              data: [{ yAxis: result.upper_limit, name: "SIS 高高联锁红线" }],
              lineStyle: { color: "#ef4444", width: 2 },
              label: { formatter: "SIS 联锁 195℃", color: "#fca5a5" },
            },
          },
        ],
      };

      return (
        <div className="my-3 rounded-xl bg-slate-950 border border-red-500/50 overflow-hidden shadow-lg">
          {/* 顶部异常摘要头 */}
          <div className="px-4 py-2.5 bg-red-950/60 border-b border-red-500/30 flex justify-between items-center">
            <span className="font-bold text-red-200 text-sm">
              ⚠️ {result.unit_id} 温升异常预测诊断卡（孤立森林异常分：{result.anomaly_score}）
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-red-600 text-white">
              关联联锁：{result.interlock_tag}
            </span>
          </div>

          {/* 中部 ECharts 趋势图 */}
          <div className="p-3">
            <ReactECharts option={chartOption} style={{ height: "210px", width: "100%" }} />
          </div>

          {/* 底部 SOP 零幻觉溯源引用卡 */}
          {result.citation && (
            <div className="mx-3 mb-3 p-3 rounded-lg bg-slate-900 border border-slate-700 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-sky-400 font-semibold">
                <span>📖 {result.citation.doc_title} · {result.citation.clause_id}</span>
                <button
                  onClick={() => onOpenPdfPage?.(result.citation.doc_title, result.citation.page_no)}
                  className="px-2 py-0.5 rounded bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 transition"
                >
                  定位原文 P.{result.citation.page_no} ↗
                </button>
              </div>
              <blockquote className="pl-2.5 border-l-2 border-amber-400 text-slate-200 leading-relaxed">
                “{result.citation.highlight_quote}”
              </blockquote>
            </div>
          )}
        </div>
      );
    },
  });

  return null;
};
```

#### 重点实操 B：声明式 `A2UI 1.0` 与开放式 `MCP Apps` 工业落地规范

<details>
<summary>📄 点击展开：A2UI 1.0 钢铁高炉交接班动态巡检单 JSON Manifest 示例与 MCP Apps 安全守则</summary>

当你在第 15 周构建钢铁旗舰 `SteelTwin OpsAgent` 时，高炉、转炉、连铸三个工段的交接班巡检表单字段各不相同。如果为每个工段硬写一套 React 组件会非常繁琐，此时可让后端 Agent 输出符合 **A2UI 1.0** 规范的声明式组件树，前端用白名单组件映射表（Catalog）安全渲染：

```json
{
  "protocol": "a2ui/1.0",
  "surfaceId": "bf02_shift_handover_panel",
  "components": [
    {
      "id": "root_card",
      "type": "IndustrialSurfaceCard",
      "props": { "title": "BF-02 二号高炉夜班交接重点监控单", "severity": "warning" },
      "children": ["kpi_row", "inspection_form"]
    },
    {
      "id": "kpi_row",
      "type": "MetricGrid",
      "props": {
        "metrics": [
          { "label": "炉体总压差", "value": "178 kPa", "trend": "+12 kPa (偏高)" },
          { "label": "热风温度", "value": "1185 ℃", "trend": "平稳" }
        ]
      }
    },
    {
      "id": "inspection_form",
      "type": "ChecklistGroup",
      "props": {
        "bindStatePath": "/shift_handover_checks",
        "items": ["确认炉顶摄像仪煤气流分布无边缘发展", "复核 7# 冷却壁水温差流量计"]
      }
    }
  ]
}
```

**关于 `MCP Apps`（Open-ended GenUI）的工业内网安全铁律**：
- `MCP Apps` 允许外部 MCP Server 返回一段自带 HTML/CSS/JS 的微应用并在 CopilotKit 的 `sandboxed iframe` 中直接跑起来。
- **面试回答标准口径**：在数据分析探索台可以启用 `MCP Apps` 快速接入第三方插件；但在 **化工厂 DCS 辅助台或断网内网（Air-gapped LAN）** 中，必须禁用外部不可信 `MCP Apps`（防止 `iframe` 内引用公网 CDN 脚本加载失败白屏或产生 XSS/数据外泄风险），核心控台一律坚持使用 **`Controlled GenUI` + 本地白名单 `A2UI`**。

</details>

---

### 3.3 武器 ③：`useHumanInTheLoop` 工业级高危操作安全审批红线

#### 工业痛点与架构底线
在化工与钢铁领域，任何涉及**下发 MES 紧急检修工单、调整排产炉次顺序、或生成冷却水阀门开度调节指令建议**的写操作，都必须满足三大铁律：
1. **强制中断挂起**：Agent 绝不能自己静默把接口调了，必须在前端显式弹出带风险等级的审批单。
2. **允许人工微调参数（Human Override）**：AI 推荐将冷却水阀 `FIC-103` 开度调至 `85%`，但现场经验丰富的班长知道此时管网水压偏高，开到 `78%` 最稳妥——审批框必须支持**编辑表单数值后再回传 `respond()`**！
3. **后端零信任二次校验**：前端传回的 `respond()` 数据仍属于不可信客户端载荷，Python 后端在真正落库 MES 前，必须校验**当前登录用户权限、物理安全硬边界（如开度严禁超过 `[0, 100]`）与 `idempotency_key` 幂等防重放**！

#### 前后端完整配对代码

```tsx
// [前端 React] frontend/src/components/hitl/MesWorkorderApprovalHITL.tsx
import React, { useState } from "react";
import { useHumanInTheLoop } from "@copilotkit/react-core/v2";
import { z } from "zod";

export const RegisterMesApprovalHITL: React.FC = () => {
  useHumanInTheLoop({
    name: "request_mes_intervention_approval",
    description: "当需要向 MES 下发检修/处置工单或提出阀门设定值调整建议时，必须调用此工具请求值班长人工审批",
    parameters: z.object({
      unitId: z.string().describe("设备位号，如 R-101"),
      valveTag: z.string().describe("建议调节的控制阀位号，如 FIC-103"),
      recommendedOpeningPct: z.number().min(0).max(100).describe("AI 建议开度百分比"),
      workorderPriority: z.enum(["P1_EMERGENCY", "P2_HIGH", "P3_ROUTINE"]),
      reasonSummary: z.string().describe("触发处置的工艺异常依据摘要"),
    }),
    render: ({ status, args, respond }) => {
      // 允许班长在 AI 推荐值基础上现场微调参数
      const [openingPct, setOpeningPct] = useState<number>(args.recommendedOpeningPct ?? 80);
      const [operatorNote, setOperatorNote] = useState<string>("现场已核对双支热电偶无漂移，同意执行");

      return (
        <div className="my-3 p-4 rounded-xl bg-amber-950/50 border-2 border-amber-500 text-amber-50 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-300 text-sm">
              🛡️ 高危处置人工审批拦截（{args.unitId} · {args.workorderPriority}）
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-200">
              {status === "executing" ? "等待班长签批..." : "审批已归档"}
            </span>
          </div>

          <p className="text-xs text-amber-100/90 leading-relaxed">
            <strong>触发依据：</strong>{args.reasonSummary}
          </p>

          <div className="grid grid-cols-2 gap-3 bg-slate-900/80 p-3 rounded-lg text-xs">
            <div>
              <label className="block text-slate-400 mb-1">
                目标调节阀 ({args.valveTag}) 核准开度 (%)：
              </label>
              <input
                type="number"
                min={0}
                max={100}
                disabled={status !== "executing"}
                value={openingPct}
                onChange={(e) => setOpeningPct(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded bg-slate-800 border border-slate-600 text-white font-mono"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">值班长签批意见（写入审计飞轮）：</label>
              <input
                type="text"
                disabled={status !== "executing"}
                value={operatorNote}
                onChange={(e) => setOperatorNote(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-slate-800 border border-slate-600 text-white"
              />
            </div>
          </div>

          {/* 仅当处于挂起等待态 (status === "executing") 时展示操作按钮 */}
          {status === "executing" && respond && (
            <div className="flex gap-3 pt-1">
              <button
                onClick={() =>
                  respond({
                    decision: "APPROVED",
                    finalOpeningPct: openingPct,
                    aiOriginalPct: args.recommendedOpeningPct,
                    operatorNote,
                    idempotencyKey: `HITL-${args.unitId}-${Date.now()}`,
                  })
                }
                className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
              >
                ✓ 批准并下发幂等 MES 工单
              </button>
              <button
                onClick={() =>
                  respond({
                    decision: "REJECTED",
                    operatorNote: operatorNote || "现场工况暂不支持调整，转人工巡检",
                  })
                }
                className="px-4 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium transition"
              >
                ✕ 驳回建议（记录负样本）
              </button>
            </div>
          )}
        </div>
      );
    },
  });

  return null;
};
```

```python
# [后端 Python] backend/app/services/mes_service.py —— 接收 HITL 结果后的后端零信任二次校验与反馈飞轮落库
import sqlite3
from fastapi import HTTPException
from pydantic import BaseModel, Field

class MesDispatchCommand(BaseModel):
    unit_id: str
    valve_tag: str
    final_opening_pct: float = Field(ge=0.0, le=100.0)
    ai_original_pct: float
    operator_note: str
    idempotency_key: str

# 物理安全硬联锁表：例如聚合反应中期严禁把冷却水阀关死到 15% 以下！
HARD_SAFETY_MIN_OPENING = {"FIC-103": 20.0}

def execute_verified_mes_workorder(cmd: MesDispatchCommand, operator_role: str) -> dict:
    if operator_role not in {"SHIFT_SUPERVISOR", "PROCESS_ENGINEER"}:
        raise HTTPException(status_code=403, detail="权限不足：仅值班长或工艺工程师可签批一级处置工单")

    min_limit = HARD_SAFETY_MIN_OPENING.get(cmd.valve_tag, 0.0)
    if cmd.final_opening_pct < min_limit:
        raise HTTPException(
            status_code=422,
            detail=f"触发物理安全硬边界拦截：{cmd.valve_tag} 最小安全开度不得低于 {min_limit}%",
        )

    with sqlite3.connect("./data/industrial_ops.sqlite") as conn:
        # 1. 幂等键防重放（防止车间网络抖动双击按钮产生两条重复检修工单）
        existing = conn.execute(
            "SELECT workorder_no FROM mes_workorders WHERE idempotency_key = ?",
            (cmd.idempotency_key,),
        ).fetchone()
        if existing:
            return {"workorder_no": existing[0], "deduplicated": True}

        workorder_no = f"WO-{cmd.unit_id}-{ abs(hash(cmd.idempotency_key)) % 100000:05d}"
        conn.execute(
            """INSERT INTO mes_workorders
               (workorder_no, unit_id, valve_tag, final_pct, idempotency_key)
               VALUES (?, ?, ?, ?, ?)""",
            (workorder_no, cmd.unit_id, cmd.valve_tag, cmd.final_opening_pct, cmd.idempotency_key),
        )

        # 2. 自动沉淀至 FDE 专家反馈飞轮表（若班长修改了 AI 推荐值，自动成为黄金评测与 Few-shot 样本！）
        conn.execute(
            """INSERT INTO hitl_feedback_flywheel
               (unit_id, ai_pct, human_pct, delta_pct, operator_note)
               VALUES (?, ?, ?, ?, ?)""",
            (
                cmd.unit_id,
                cmd.ai_original_pct,
                cmd.final_opening_pct,
                round(cmd.final_opening_pct - cmd.ai_original_pct, 2),
                cmd.operator_note,
            ),
        )
        conn.commit()

    return {"workorder_no": workorder_no, "deduplicated": False}
```

---

### 3.4 武器 ④：`useFrontendTool` 让 Agent 直接操控中控大屏

#### 工业场景亮点
当操作员问：“帮我把左侧大屏时间轴拉近到刚才 `TI-101` 开始爬坡的那 15 分钟，并在工艺关系图上把受影响的下游阀门标红”，不需要后端生成图片，直接让 Agent 调用前端注册的 `useFrontendTool` 本地操控 ECharts 与 `@antv/g6` 画布，响应时间 `< 10ms`！

```tsx
// [前端 React] frontend/src/components/tools/useDashboardFrontendTools.ts
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";

interface DashboardToolCallbacks {
  onZoomTimeline: (startIso: string, endIso: string, highlightTag: string) => void;
  onHighlightGraphNodes: (nodeIds: string[], pulseColor: string) => void;
}

export function useDashboardFrontendTools({
  onZoomTimeline,
  onHighlightGraphNodes,
}: DashboardToolCallbacks) {
  // 前端工具 1：自动缩放主监控大屏的 ECharts 时序窗口并高亮异常传感器曲线
  useFrontendTool({
    name: "focus_scada_timeline_window",
    description: "缩放中控台主趋势图的时间轴范围，并高亮指定的传感器位号曲线",
    parameters: z.object({
      startTime: z.string().describe("起始时间，如 20:35"),
      endTime: z.string().describe("结束时间，如 20:55"),
      sensorTag: z.string().describe("需要加粗高亮的测点位号，如 TI-101"),
    }),
    handler: async ({ startTime, endTime, sensorTag }) => {
      onZoomTimeline(startTime, endTime, sensorTag);
      return {
        status: "ok",
        message: `大屏趋势图已聚焦至 [${startTime} ~ ${endTime}] 并高亮传感器 ${sensorTag}`,
      };
    },
  });

  // 前端工具 2：在 @antv/g6 设备联锁知识图谱画布上闪烁高亮故障传播路径节点
  useFrontendTool({
    name: "highlight_interlock_graph_path",
    description: "在设备联锁拓扑图谱中高亮异常传播链路上的设备与阀门节点",
    parameters: z.object({
      nodeIds: z.array(z.string()).describe("需要高亮的图谱节点 ID 数组，如 ['R-101', 'TI-101', 'SIS-102', 'XV-102']"),
      severity: z.enum(["warning", "critical"]),
    }),
    handler: async ({ nodeIds, severity }) => {
      const color = severity === "critical" ? "#ef4444" : "#f59e0b";
      onHighlightGraphNodes(nodeIds, color);
      return {
        status: "ok",
        highlightedCount: nodeIds.length,
      };
    },
  });
}
```

---

### 3.5 武器 ⑤：控制面与高频数据面分离架构及 React/Vue 技术栈选型

> 🚨 **安全红线**：
> **工业架构致命红线（面试必考）**：绝对禁止把 DCS/SCADA 的 `100ms–1s` 高频传感器实时采样点塞进 CopilotKit 的 `Shared State` 或让 Python LangGraph 每秒发一次 `STATE_DELTA`！那样会瞬间打爆 JSON Patch 序列化队列、阻塞大模型事件循环并拖垮浏览器主线程。

#### 1. 控制面（AG-UI）与高频数据面（SCADA Stream）双通道分离架构

正确的工业级做法是严格遵循 **“高频数据面走直连流 + 低频语义控制面走 AG-UI”** 的双轨制：

```mermaid
flowchart LR
    subgraph Backend["Python 工业后端 (2核4G 容器组)"]
        Sim["DCS/SCADA 高频遥测回放引擎 (100ms~1s 采样点)"]
        Feat["滑动窗口统计聚合器 (每 5~10s 计算均值/斜率/Z-Score)"]
        LG["LangGraph 智能体认知中枢 (按需推理与联锁归因)"]
    end

    subgraph Browser["浏览器前端中控大屏"]
        RingBuf["TypedArray 环形缓冲区 (保留最近 600 个高频点)"]
        Canvas["ECharts / WebGL 实时波形大屏 (60fps 局部刷新)"]
        CKState["CopilotKit useAgent Shared State (低频语义摘要 <= 4KB)"]
        SideCopilot["右侧 Copilot 诊断与 HITL 审批栏"]
    end

    Sim ==>|"【高频数据面】原生 WebSocket / 轻量 SSE 直推 (不经过 LLM)"| RingBuf
    RingBuf ==> Canvas
    Sim --> Feat
    Feat -.->|"异常越限触发或每 10s 节流快照"| CKState
    CKState <-->|"【低频控制面】AG-UI 1.0 同步设备位号、统计特征、卡片与审批"| LG
    LG <--> SideCopilot
    SideCopilot -.->|"useFrontendTool 指令 (缩放时间窗/打标记)"| Canvas
```

- **数据面（Data Plane）**：`ws://host/ws/scada/R-101` 每 500ms 推送 `{ t: 1733403001, ti101: 189.2, pi102: 1.42 }`，前端存入固定长度环形数组直喂 ECharts `appendData`，零 LLM 开销。
- **控制面（Control Plane）**：前端仅通过节流函数（如每 10 秒，或在用户发起提问/本地检测到斜率越限瞬间），把**聚合后的语义特征快照**（如 `{ unit_id: "R-101", latest_pv: 189.2, slope_5m: "+0.72℃/min", dead_sensor_flag: false }`，体积不到 `500 Bytes`）写入 `agent.setState(...)`！

#### 2. Vue 3 / VitePress 与 React 技术栈选型终极建议

很多原本写 Vue 3 的前端同学会问：*“我手头的 `myknowledge` 仓库是 VitePress（基于 Vue 3），`knowledge-llm` 前端也是 Vue 3，我转型做工业 Agent 到底该用 Vue 3 还是 React？”*

请对照以下客观工程事实做决策：

| 评估维度 | **Vite + React 19 + TypeScript（强烈推荐用于双旗舰项目）** | **Vue 3 + `@copilotkit/vue` 或 `@ag-ui/client`** | **VitePress 静态文档站（如本仓库 `/docs`）** |
| :--- | :--- | :--- | :--- |
| **CopilotKit 支持等级** | **GA（官方一等公民）**：`/v2` 全部最新 Hooks、A2UI 渲染器、Inspector 零延迟同步首发 | **Supported**：基础对话与部分能力可用，或直接基于底层框架无关的 `@ag-ui/client` 封装 Vue Composable | **不适合改造为复杂业务控台**（SSR 编译期无 `window`/`ReadableStream`，MPA 切页易丢流连接） |
| **求职简历加分效应** | 国内外 AI Agent 创业公司与工业 AI 团队 **80%+ 的 Agentic UI 生态基于 React/Next.js**；一个原本精通 Vue 的前端再拿出高质量 React + CopilotKit 作品，直接证明“双栈通吃” | 适合进军存量传统国企/制造软件厂（很多老牌 MES 前端是 Vue 3 + Element Plus / Ant Design Vue） | 仅适合托管你的学习笔记、架构设计文档与评测报告 |
| **最佳实践路线** | **主攻选它！** 用 `Vite + React 19 + TailwindCSS + ECharts + @antv/g6 + @copilotkit/react-core/v2` 构建 `ChemGuard Copilot` 与 `SteelTwin OpsAgent` | **精准理解它！** 在阅读 `knowledge-llm` 源码时，懂得如何用 `@ag-ui/client` 仅花 40 行代码替换掉它原本 359 行的 `useAgentRunStream.js` | **各司其职！** 保持现有 VitePress 纯净不动，用来沉淀转型技术博客 |

<details>
<summary>📄 点击展开：如果面试官问“我们厂现有 MES 前端全是 Vue 3，怎么低成本接入你的 Python AG-UI 后端？”（40 行 Vue 3 Composable 满分答案）</summary>

得益于 **AG-UI 1.0 是与前端框架完全解耦的开放协议**，你的后端 Python `LangGraphAGUIAgent` 一行代码都不用改，Vue 3 老系统只需安装官方轻量的 `@ag-ui/client` 即可无缝消费同一套事件流：

```typescript
// vue-mes-adapter/src/composables/useIndustrialAgUi.ts (Vue 3 Composition API 直连 AG-UI 1.0)
import { ref, shallowRef } from "vue";
import { HttpAgent } from "@ag-ui/client";

export function useIndustrialAgUi(endpointUrl: string, initialUnitId = "R-101") {
  const isRunning = ref(false);
  const streamingText = ref("");
  const sharedState = ref<Record<string, any>>({ active_unit: { unit_id: initialUnitId } });
  const pendingApproval = shallowRef<any | null>(null);

  const agent = new HttpAgent({ url: endpointUrl });

  const askCopilot = async (prompt: string) => {
    isRunning.value = true;
    streamingText.value = "";
    agent.setState(sharedState.value);
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content: prompt });

    await agent.runAgent({}, {
      onTextMessageContentEvent: ({ event }) => {
        streamingText.value += event.delta;
      },
      onStateDeltaEvent: ({ event }) => {
        // 接收后端 RFC 6902 JSON Patch 增量同步状态
        console.debug("[AG-UI State Delta]", event.delta);
      },
      onToolCallEndEvent: ({ toolCallName, toolCallArgs }) => {
        if (toolCallName === "request_mes_intervention_approval") {
          pendingApproval.value = JSON.parse(toolCallArgs);
        }
      },
    });
    isRunning.value = false;
  };

  return { isRunning, streamingText, sharedState, pendingApproval, askCopilot };
}
```

</details>

---

## 第四章：本地调试神器 Inspector 与工业私有化防坑核对单

### 4.1 开启 CopilotKit Inspector 透视黑盒

前后端联调 LangGraph 时，最怕遇到“界面没反应，不知道是后端没发事件、还是 Zod 参数名大小写没对上”。
在 `localhost` 开发环境下，`<CopilotKitProvider>` 内置了 **CopilotKit Inspector** 调试器（可通过属性显式控制开启）：

1. **Event Stream 时间线**：按毫秒查看 `RUN_STARTED` → `STEP_STARTED` → `TOOL_CALL_ARGS` → `STATE_DELTA` 每一帧原始 JSON，一眼揪出字段拼写不一致（例如后端吐了 `unit_id` 蛇形命名，前端 Zod 写了 `unitId` 驼峰命名）。
2. **Shared State 实时快照对比**：修改前端设备下拉框时，直接在 Inspector 面板确认 `agent.state` 是否已立即变更。
3. **Tool Definitions 注册检查**：确认 `useHumanInTheLoop` 和 `useFrontendTool` 的 Schema 是否已随 `RunAgentInput.tools` 成功上报给后端模型。

### 4.2 工业生产与 2核4G 部署六大防坑核对单（上线前必查）

| 编号 | 高频踩坑现象 | 根本原因剖析 | 生产级解决处方 |
| :--- | :--- | :--- | :--- |
| **坑 1** | 本地流式丝滑，部署到 2核4G 云服务器经 Nginx 反代后变成“憋 15 秒一次性蹦出全部文字与卡片” | Nginx 默认开启 `proxy_buffering on`，把后端发出的 AG-UI SSE 小分片全部攒在缓冲区里了 | 在 Nginx 对应 `location /api/copilotkit` 块强制配置：<br>`proxy_buffering off;`<br>`proxy_cache off;`<br>`proxy_http_version 1.1;`<br>`chunked_transfer_encoding on;`<br>并在响应头确保 `X-Accel-Buffering: no` |
| **坑 2** | `useRenderToolCall` 在流式输出前 1 秒页面白屏报错 `Cannot read properties of undefined` | 在 `status === "inProgress"` 阶段，`args` 是流式增量拼装的部分对象，嵌套字段（如 `args.citation.page_no`）尚未到达 | 严格使用可选链 `args?.citation?.page_no`，并在 `status !== "complete"` 时优先返回脉冲骨架屏组件 |
| **坑 3** | 车间操作员刷新浏览器后，正在等待签批的 HITL 弹窗丢失了 | 后端 LangGraph 使用了内存态 `MemorySaver` 或前端未固定持久化 `threadId` | 后端一律挂载 `AsyncSqliteSaver("./data/checkpoints.sqlite")`，前端将当前活跃工单 `threadId` 同步在 URL Query 或 `sessionStorage` 中 |
| **坑 4** | 2核4G 服务器跑 Next.js `dev` 模式直接把内存吃满触发 OOM Killed | `next dev` 热更新编译器常驻高达 `800MB–1.2GB` RAM | 本地 Mac 开发调试；上传 2核4G 云服务器一律采用 **Vite 静态构建交由 Nginx（`40MB`）+ Hono 轻量 `CopilotRuntime`（`130MB`）** 或单 FastAPI 直连拓扑 |
| **坑 5** | DeepSeek / Qwen 偶发网络波动超时，导致前端 `isRunning` 永远卡在转圈态 | 后端未设置模型单步超时与异常兜底事件 | 在 Python `ChatOpenAI` 设置 `timeout=25.0, max_retries=1`，并在外层捕获超时返回确定性左脑 ML 得分 + `RUN_ERROR` 友好降级提示 |
| **坑 6** | 工厂局域网离线演示时，CopilotKit 样式错乱或图标显示方块 | 未本地打包 `@copilotkit/react-core/v2/styles.css` 或引用了在线 Google Fonts | 在入口 `main.tsx` 显式静态引入本地 CSS，所有字体、ECharts 与 `@antv/g6` 静态资源 100% 随 `dist/` 离线打包 |

---

> 💡 **实战提示**：
> **下一步行动指引**：读完本手册后，无需立刻背诵所有 API。请直接打开下一篇重磅实操指南 **[《04-3至6个月超详细逐周学习路线图（精确到天与实操命令）》](./04-3至6个月超详细逐周学习路线图（精确到天与实操命令）.md)**——我们已将这些核心武器拆解进了 **第 12 周与第 13 周** 的每日晚间 2 小时打卡任务中，带你从第一行 Python 类型注解开始，稳扎稳打拼装出完整的化工与钢铁双旗舰系统！
