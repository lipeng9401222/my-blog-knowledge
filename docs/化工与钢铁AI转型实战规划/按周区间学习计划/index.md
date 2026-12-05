---
title: 分周区间学习计划总览（W1–W24）
date: 2026-12-05
category: 化工与钢铁AI转型实战规划
tags:
  - 学习路线
  - 按周规划
  - 前端转AI
  - 工业Agent
description: 按六大周区间科学拆分的3至6个月在职转型学习总课表、JD 18条全映射与前端心智迁移速查
comment: false
---

# 分周区间学习计划总览（3–6个月在职通关导航）

![前端转工业AI与Agent五阶段通关路线图](/images/industrial-ai/03-roadmap-24weeks.png)

> 💡 **为什么按「周区间」拆解学习？**  
> 在职前端工程师最怕面对冗长杂乱的单篇巨幅文档产生畏难感。我们将整个 3–6 个月转型工程科学切分为 **6 大独立闭环的「周区间」**——每个周区间聚焦攻克一类核心能力、同步嵌入对应的数据库模块，并在区间末尾交付一个可独立运行验收的子系统模块！

## 🗓️ 六大周区间一键直达课表（含同步数据库任务）

| 周区间分册（点击直达） | 3月极速版 | 4月标准版（推荐） | 6月稳健版 | 区间核心工程目标 | 同步攻克数据库模块 |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **[01｜第 1–2 周：Python工程化与2核4G网关](./01_第01至02周_Python工程化与2核4G流式网关)** | 第 1 周 | **第 1–2 周** | 第 1–4 周 | `uv + Pydantic v2 + FastAPI` 流式网关，完成新购 2核4G 服务器 Swap 加固与上线 | `SQLite (WAL)` + `PostgreSQL 16` 异步 ORM 基础 |
| **[02｜第 3–5 周：化工钢铁时序清洗与预测建模](./02_第03至05周_化工钢铁时序数据清洗与预测建模)** | 第 2–3 周 | **第 3–5 周** | 第 5–8 周 | TEP 化工与钢铁数据集脏数据清洗、`IsolationForest` 异常打分、`PyTorch CPU LSTM` + ONNX 预测 | `DuckDB + Parquet` 列式分析 + 工业时序库 (`TDengine`/`TimescaleDB`) |
| **[03｜第 6–9 周：工业复杂文档RAG与图谱复活](./03_第06至09周_工业复杂文档RAG与知识图谱复活)** | 第 4–6 周 | **第 6–9 周** | 第 9–12 周 | 伴读 `knowledge-llm` 源码，攻克跨页联锁表分块、四级混合检索，在 2核4G 复活因果知识图谱 | `SQLite-vec/Chroma` + `Milvus` 原理 + `NetworkX/Neo4j Cypher` |
| **[04｜第 10–13 周：LangGraph与CopilotKit工作台](./04_第10至13周_LangGraph编排与CopilotKit前端工作台)** | 第 7–9 周 | **第 10–13 周** | 第 13–18 周 | `LangGraph` 断点状态机、`FastMCP` 工具、`n8n` 飞书巡检、**CopilotKit** 生成式卡片与车间 HITL 审批 | `LangGraph Checkpointer` 状态库 + `Redis Stream` 队列 + 安全 `Text-to-SQL` |
| **[05｜第 14–16 周：双旗舰产品上线评测与求职冲刺](./05_第14至16周_双旗舰产品上线评测与求职冲刺)** | 第 10–12 周 | **第 14–16 周** | 第 19–22 周 | 化工 `ChemGuard` + 钢铁 `SteelTwin` 双产品公网上线、60 题黄金评测集 4 轮提分、简历与面试通关 | 生产库备份限流、幂等防重压测与 `Langfuse` 观测存储 |
| **[06｜第 17–24 周：6个月稳健版拆解与高阶深化](./06_第17至24周_6个月稳健版拆分与高阶多智能体深化)** | 选修拔高 | 选修拔高 | **第 17–24 周** | 6 个月稳健节奏逐周对照表、多智能体博弈排产、防爆平板多模态巡检与入职 90 天 FDE 驻场预演 | 多租户权限隔离 (RLS) 与企业存量异构库只读网关 |

---

## 第一章：开篇全景导航

### 1.1 五大阶段演进与双旗舰产物拼装全景图

在接下来的 16 周里，你每周周末产出的代码都不是孤立的练习脚本，而是像拼装工业模块化机组一样，逐周汇入你的个人 Monorepo 仓库 `industrial-copilot-platform/`，最终自然合成为两套有线上公网 Demo、有量化评测账本的硬核代表作：

```mermaid
flowchart LR
    subgraph P1["阶段一 (W1-W2) ｜ Python 与异步网关基建"]
        W1["W1: uv + Pydantic v2 结构化提取"]
        W2["W2: FastAPI 异步 SSE + 2核4G Docker/Swap"]
        W1 --> W2
    end

    subgraph P2["阶段二 (W3-W5) ｜ 左脑工业时序与 ML"]
        W3["W3: TEP/钢铁时序清洗与死值检测"]
        W4["W4: 滑窗特征 + IsolationForest/LightGBM"]
        W5["W5: PyTorch CPU LSTM + ONNX 毫秒推理"]
        W3 --> W4 --> W5
    end

    subgraph P3["阶段三 (W6-W9) ｜ 右脑工业 RAG 与图谱"]
        W6["W6: Docling/MinerU 跨页表与位号清洗"]
        W7["W7: 父子分块 + BM25/稠密/RRF/Rerank"]
        W8["W8: 双框架对比 + SQLite 确定性联锁图谱"]
        W9["W9: LightRAG/PropertyGraph + AntV G6"]
        W6 --> W7 --> W8 --> W9
    end

    subgraph P4["阶段四 (W10-W13) ｜ 智能体编排与前端护城河"]
        W10["W10: LangGraph 状态机与 SQLite 断点"]
        W11["W11: FastMCP 工具化 + n8n 定时巡检"]
        W12["W12: CopilotKit v2 + AG-UI 受控卡片"]
        W13["W13: HITL 车间签批 + 控制/数据面分离"]
        W10 --> W11 --> W12 --> W13
    end

    subgraph P5["阶段五 (W14-W16) ｜ 双旗舰交付与求职通关"]
        W14["W14: 化工旗舰 ChemGuard Copilot 上线"]
        W15["W15: 钢铁旗舰 SteelTwin + 4轮量化评测"]
        W16["W16: FDE 汇报文档 + 简历与面试通关"]
        W14 --> W15 --> W16
    end

    P1 --> P2 --> P3 --> P4 --> P5
```

---

### 1.2 两张化工 AI 应用工程师 JD 截图 18 条要求 100% 对照映射表

下表将目标岗位两张原始截图中的 **全部 18 条招聘原文** 逐字拆解，明确标注你在**哪一周攻克、产出什么实证代码**，确保学习过程零偏航、零废动作：

| 编号 | 类别 | 招聘 JD 截图逐字原文（18 条全覆盖） | 精确攻克周次 | 核心交付实证（写进简历的硬核证据） |
| :---: | :---: | :--- | :---: | :--- |
| **01** | 岗位职责 1 | 基于大模型（DeepSeek/Qwen等）及传统ML框架，开发工艺优化、预测性维护、质量检测、智能排产等应用 | `W1, W4, W14, W15` | 化工反应釜飞温预警（预测性维护）+ 钢板7类缺陷诊断（质量检测）+ 连铸排产微调协同（智能排产） |
| **02** | 岗位职责 2 | 工业数据工程：处理DCS/SCADA时序数据，完成清洗、特征工程、标注，构建高质量数据集 | `W3, W4` | TEP 化工 52 变量与钢铁高频热电偶清洗流水线（多频对齐、死值方差检测、`PV-SV` 残差滑窗特征集） |
| **03** | 岗位职责 3 | 模型与服务集成：使用FastAPI/Flask封装模型为API，对接MES/工业互联网平台，保障稳定性与实时性 | `W2, W5, W11, W13` | FastAPI 异步网关、`asyncio.to_thread` 防阻塞隔离、超时降级熔断、模拟 MES 幂等工单回写接口 |
| **04** | 岗位职责 4 | 私域知识库构建：基于RAG构建工业智能知识库，完成规程、手册、案例等文档的语料清洗、向量化与集成 | `W6, W7, W8, W9` | HAZOP/SOP 跨页表格表头继承、位号正则归一化、父子分块+四级混搜+轻量联锁知识图谱 |
| **05** | 岗位职责 5 | 跨部门协同：与工艺/运维团队协作，收集反馈优化模型；编写技术文档及汇报材料 | `W13, W15, W16` | HITL 班长修改参数自动落库 `feedback_flywheel` 飞轮、ISA-95 集成规范文档与 POC ROI 汇报材料 |
| **06** | 基础条件 1 | 本科及以上，计算机、AI、自动化、软件、数学、统计等相关专业 | `W16` | 突出软件工程科班功底 + 工业过程控制数学统计特征建模实证 |
| **07** | 基础条件 2 | 2年以上AI/ML开发经验（优秀硕士应届生可放宽） | `W1–W16 全程` | 以“成熟生产级前端/全栈工程资历 + 2套2C4G线上工业Agent闭环 + 4轮量化Eval报告”正面破局 |
| **08** | 技术能力 1 | 熟练Python及Pandas/NumPy/Scikit-learn，工程编码习惯良好 | `W1, W3, W4` | `uv` + `Ruff` 零警告 + `Pydantic v2` + `pytest` 单元测试 + `Scikit-learn Pipeline` 标准工程封装 |
| **09** | 技术能力 2 | 熟悉PyTorch或TensorFlow | `W5` | `torch-cpu` 多变量滑窗 `LSTM/GRU` 趋势预测训练 + `ONNX Runtime` CPU 限线程毫秒级推理（`<30ms`） |
| **10** | 技术能力 3 | 熟悉大模型应用：提示词工程、LangChain/LlamaIndex RAG开发、API调用 | `W1, W7, W8, W9` | DeepSeek/Qwen 结构化输出、LangChain 工具链与 LlamaIndex `PropertyGraphIndex` 双框架实战 |
| **11** | 技术能力 4 | 熟悉RESTful API开发（FastAPI/Flask/Django）及Docker基本操作 | `W2, W14` | FastAPI 主力网关 + Flask 对照 Demo + 多阶段瘦身 Dockerfile + 2核4G `mem_limit` 容器编排 |
| **12** | 加分项 1 | 有流程行业（化工、钢铁、电力、制药、能源等）项目经验 | `W3, W14, W15` | 双旗舰精准命中**化工（聚合反应釜 TEP）+ 钢铁（高炉悬料/连铸漏钢/钢板缺陷）**两大核心流程工业 |
| **13** | 加分项 2 | 熟悉工业时序预测（LSTM/Transformer等） | `W5` | 亲手训练多变量 `LSTM` 预测未来 10 步釜温与结晶器热流，并掌握与 `PatchTST` 的选型边界 |
| **14** | 加分项 3 | 熟悉Dify/n8n等编排工具或Agent框架 | `W10, W11` | 代码态主力 **LangGraph v1** + 自动化态 **2核4G 部署 `n8n`（512MB限额）** + Dify/FastGPT 架构对照 |
| **15** | 加分项 4 | 了解MES/SCADA/DCS数据交互逻辑 | `W3, W11, W13` | 严格落地 ISA-95 四层边界（L1/L2 DCS/SCADA 只读遥测流 + L3 MES 经人工审批幂等写入） |
| **16** | 加分项 5 | 了解化工/冶金/制药等领域常见工艺原理或安全规范 | `W3, W6, W14, W15` | 吃透化工飞温、HAZOP 偏差、SIS `2oo3` 联锁及钢铁高炉压差悬料、连铸黏结漏钢核心机理 |
| **17** | 通用能力 1 | 良好沟通与团队协作，能理解非技术背景同事需求 | `W12, W13, W16` | 用 CopilotKit 诊断卡、原文页码溯源与可微调审批框替代黑盒文本，让车间班长“零学习成本敢拍板” |
| **18** | 通用能力 2 | 自驱力强，对工业AI落地有热情 | `W1–W16 全程` | 连续 16 周 Git 提交演进记录、2核4G 极限内存调优实录与完整的行业调研知识库 |

---

### 1.3 三档时间节奏换算指南（3个月极速 / 4个月标准 / 6个月稳健）

每个人工作忙闲不同。本手册正文按最科学的 **16 周标准冲刺版（4 个月）** 逐天展开；若你时间极度充裕或经常加班，请按以下换算规则无缝缩放：

| 阶段划分 | 主轴：**16 周标准版（4 个月）**<br>每周 `15–18h`（晚 2h×4~5 + 周末 7h） | 压缩：**12 周极速版（3 个月）**<br>每周 `20–24h`（需具备基础 Python/Docker） | 拉长：**24 周稳健版（6 个月）**<br>每周 `10–12h`（高频加班/零压力节奏） | 弹性缩放操作口诀 |
| :--- | :---: | :---: | :---: | :--- |
| **第一阶段：Python 与异步网关** | **第 1–2 周**（2 周） | **第 1 周**（W1+W2 合并，周末直上 2C4G） | **第 1–4 周**（拆细语法、Pydantic、FastAPI、Docker） | 有 Node/Docker 底子可压至 1 周；零 Python 基础稳扎 3–4 周 |
| **第二阶段：工业数据与时序 ML** | **第 3–5 周**（3 周） | **第 2–3 周**（W3+W4 合并清洗与 Sklearn，W5 跑 ONNX） | **第 5–8 周**（每周专注 1 个数据集与 1 类模型） | 重点保住“防数据穿越”与“ONNX CPU 推理”，不陷入调参炼丹 |
| **第三阶段：工业 RAG 与轻量图谱** | **第 6–9 周**（4 周） | **第 4–6 周**（W6+W7 合并 ETL 与混搜，W8+W9 合并图谱） | **第 9–12 周**（从容精读 `knowledge-llm` 分块源码） | 核心护城河之一，绝不可跳过 Metadata 硬过滤与位号词典 |
| **第四阶段：LangGraph 与 CopilotKit** | **第 10–13 周**（4 周） | **第 7–9 周**（W10+W11 合并后端编排，W12+W13 合前端） | **第 13–18 周**（深化多中间件、A2UI 与大屏交互细节） | 前端转型的王牌差异化区间，务必把交互卡片打磨到极致 |
| **第五阶段：双旗舰合成与评测求职** | **第 14–16 周**（3 周） | **第 10–12 周**（W10 化工、W11 钢铁、W12 评测与投递） | **第 19–24 周**（详见第七章扩展排期与进阶深化表） | 先封版化工 `ChemGuard`，再 80% 架构复用快速派生钢铁 `SteelTwin` |

---

### 1.4 前端工程师“秒懂”AI 全栈概念映射速查表

别被 Python 生态的新名词吓到——你过去写前端每天都在用的工程设计模式，在 AI 全栈里几乎都有 **1:1 的同构对应物**：

| 你早已精通的前端工程概念 | Python / AI Agent 全栈对应物 | 一句话打通任督二脉（心智迁移点） |
| :--- | :--- | :--- |
| **`pnpm` + `package.json` + `pnpm-lock.yaml`** | **`uv` + `pyproject.toml` + `uv.lock`** | Rust 编写的极速 Python 包管理器，告别古老缓慢的 `pip` 与 `conda` 环境冲突 |
| **`ESLint` + `Prettier`** | **`Ruff`（`ruff check` / `ruff format`）** | 毫秒级静态检查与格式化工具，一秒让你的 Python 代码显得像写了 3 年的老手 |
| **`TypeScript Interface` + `Zod Schema`** | **`Python Type Hints` + `Pydantic v2 BaseModel`** | 不仅校验 HTTP 入参，更直接导出 JSON Schema 逼迫大模型 100% 吐出合法 JSON（消灭正则解析） |
| **`Node.js Event Loop` + `Worker Threads`** | **`FastAPI asyncio` + `asyncio.to_thread()`** | Python 异步也是单线程事件循环！跑 Pandas/ONNX 等 CPU 密集型计算必须丢进线程池防卡死网关 |
| **`Axios / Express Middleware` 洋葱模型** | **Yuxi `Agent Middleware`（如 `KnowledgeBaseMiddleware`）** | 在本地 `knowledge-llm` 源码中，工具注入、上下文超过 90k 自动摘要压缩全是靠中间件热插拔实现的 |
| **`Redux / Pinia Store` + 状态机 `XState`** | **`LangGraph StateGraph` + `CopilotKit Shared State`** | 图节点（Node）就是异步 Reducer，条件边（Conditional Edge）就是路由守卫，前后端共享同一份 Store |
| **`IndexedDB / LocalStorage` 状态持久化** | **`AsyncSqliteSaver`（LangGraph Checkpointer）** | 每走完一个推理节点自动往本地 SQLite 存一次快照，服务器重启或断网后也能原地接着审批 |
| **`BullMQ` 队列任务** | **`ARQ`（基于 Redis 的轻量异步队列）** | `knowledge-llm` 用它把长耗时文档解析与智能体后台运行解耦出 Web 进程 |
| **`Vitest / Playwright` E2E 回归测试** | **`pytest` + `Promptfoo / Ragas` 自动化评测** | 改完一行 Prompt 或分块大小后，自动跑 60 条黄金测试集看召回率涨了还是跌了，告别“凭感觉调优” |

---

### 1.5 本地活教材 `knowledge-llm`（Yuxi-Know v0.6.0）伴读指南

你电脑本地 `/Users/juanjuan/Projects/personal/智途优程/knowledge-llm` 是一份极佳的工业级开源参考代码库（Python `uv` + FastAPI + ARQ + LangGraph v1 + DeepAgents Middlewares + RAGFlow-like 分块 + Vue 3）。但直接照搬它上 2核4G 会踩两个大坑：
1. **它的全量 Docker 编排太重**：默认包含 Postgres、Redis、MinIO、Milvus、Sandbox Provisioner 等十几个容器，2核4G 必爆内存。
2. **它的知识图谱模块与现代 AG-UI 交互缺失**：在该仓库 `backend/package/yuxi/knowledge/` 下，原版重型图谱目录已被精简移除，`implementations/` 仅保留了重型 `milvus.py`；前端 `AgentView.vue` 仍是手写 359 行流解析的传统聊天框。

因此，我们的策略是**“借壳取精、轻装再造”**——在 W1、W2、W6、W7、W9、W10、W15 精准切入精读它最核心的 10 个源码文件，吸收其企业级分层思想，同时亲手用 **`SQLite-vec/Chroma` + `NetworkX/LightRAG` + `CopilotKit AG-UI`** 打造出能在 2核4G 丝滑运行的升级版工业双旗舰！

---
