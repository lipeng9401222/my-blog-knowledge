# 06｜工业AI与Agent必学「五大数据库体系」全景学习路线

> [!TIP]
> **专册核心定位：给前端跨界者的「工业 AI 数据底座全景作战图」**
> 很多前端工程师在转型 **化工与钢铁领域 AI 应用工程师 / Agent 开发 / 前线部署工程师（FDE）** 时，一听到“补齐数据库短板”，第一反应就是去买一本厚达 800 页的《MySQL 内核源码剖析》死磕 B+ 树页分裂与 MVCC 锁间隙——**这是性价比最低的“自杀式内卷”！**
>
> 在真实的流程工业智能体（双脑 Agent）架构中，没有任何一种单一数据库能包打天下：你需要用 **时序库（TSDB / DuckDB）** 扛住反应釜与连铸机每秒数千测点的脉冲写入，用 **向量库（pgvector / Milvus）** 精准召回跨页安全规程，用 **图数据库（Neo4j / NetworkX）** 穿透 5 层阀门联锁因果链，用 **关系库（SQLite / PostgreSQL）** 锁死 LangGraph 审批状态与 MES 幂等工单，再用 **Redis Stream** 撑起车间弱网下的流式断线续传。本专册作为全套规划的第 `06` 册数据底座专篇，与 [`01-2核4G算力选型`](./01-2核4G云服务器AI实战边界与工具选型指南.md)、[`02-工业知识库与图谱源码解析`](./02-工业知识库与知识图谱深度解析：从knowledge-llm源码到化工钢铁实战.md)、[`03-CopilotKit与AG-UI实战`](./03-CopilotKit与AG-UI前端转Agent核心实战手册.md)、[`04-逐周学习路线图`](./04-3至6个月超详细逐周学习路线图（精确到天与实操命令）.md) 及 [`05-双领域产品全案`](./05-化工与钢铁双领域Agent实战产品全案与打磨手册.md) 严丝合缝咬合，结合本地企业级活教材 **`knowledge-llm` 真实源码**，为你彻底打通五大异构数据库的核心原理、代码实战、逐周嵌入课表与 **2核4G 极限内存选型账本**。

---

## 📑 全册目录导航

- [第一章：前端跨界学数据库的「反内卷铁律」与全景分工图](#第一章前端跨界学数据库的反内卷铁律与全景分工图)
  - [1.1 破除三大误区：为什么转工业 AI 绝不是去考传统后端 DBA？](#11-破除三大误区为什么转工业-ai-绝不是去考传统后端-dba)
  - [1.2 化工与钢铁「双脑 Agent」五大异构数据库全景数据流向图](#12-化工与钢铁双脑-agent五大异构数据库全景数据流向图)
  - [1.3 前端熟悉概念 1:1 秒懂映射表（十分钟打通任督二脉）](#13-前端熟悉概念-11-秒懂映射表十分钟打通任督二脉)
- [第二章：五大数据库核心必学知识点与化工/钢铁代码级实战](#第二章五大数据库核心必学知识点与化工钢铁代码级实战)
  - [2.1 第一站：关系型与多模基石 —— SQLite (WAL) 与 PostgreSQL 16](#21-第一站关系型与多模基石--sqlite-wal-与-postgresql-16)
  - [2.2 第二站：RAG 混合检索引擎 —— SQLite-vec / Chroma → pgvector → Milvus 2.5](#22-第二站rag-混合检索引擎--sqlite-vec--chroma--pgvector--milvus-25)
  - [2.3 第三站：化工与钢铁 JD 杀手锏 —— 工业时序数据库（TSDB）与 DuckDB 列式分析](#23-第三站化工与钢铁-jd-杀手锏--工业时序数据库tsdb与-duckdb-列式分析)
  - [2.4 第四站：多跳因果推理 —— 轻量图存储（NetworkX + SQLite / LightRAG）与 Neo4j (Cypher)](#24-第四站多跳因果推理--轻量图存储networkx--sqlite--lightrag与-neo4j-cypher)
  - [2.5 第五站：高并发流与异步队列 —— Redis 7（结合 ARQ 与 Redis Stream）](#25-第五站高并发流与异步队列--redis-7结合-arq-与-redis-stream)
- [第三章：按「周区间」无缝嵌入 3–6 个月总路线的学习课表](#第三章按周区间无缝嵌入-36-个月总路线的学习课表)
  - [3.1 五大周区间嵌入全景路线图（拒绝孤立脱节）](#31-五大周区间嵌入全景路线图拒绝孤立脱节)
  - [3.2 分周区间深度学习清单、实操小实验与通关标准（DoD）](#32-分周区间深度学习清单实操小实验与通关标准dod)
- [第四章：2核4G 云服务器数据库混部「红绿灯」内存账本与高频面试真题](#第四章2核4g-云服务器数据库混部红绿灯内存账本与高频面试真题)
  - [4.1 2核4G 云服务器数据库混部「红绿灯」选型与内存精算账本](#41-2核4g-云服务器数据库混部红绿灯选型与内存精算账本)
  - [4.2 工业 AI / Agent 面试高频 8 大数据库真题与满分标准答案](#42-工业-ai--agent-面试高频-8-大数据库真题与满分标准答案)

---

## 第一章：前端跨界学数据库的「反内卷铁律」与全景分工图

### 1.1 破除三大误区：为什么转工业 AI 绝不是去考传统后端 DBA？

在互联网传统 CRUD 后端面试中，候选人常被追问“MySQL InnoDB 页分裂的底层 C++ 链表指针怎么挪动”、“亿级订单如何用 ShardingSphere 分 64 库 64 表”、“分布式事务 Seata 两阶段提交怎么防悬挂”。但当你翻开**万华化学、宝武智维、中控技术或工业大模型创业公司**的 AI 应用工程师 / Agent 架构师 / FDE 岗位 JD 时，你会发现考察重心发生了根本性的范式转移：

| 对比维度 | ❌ 传统互联网后端 / DBA 内卷死胡同（坚决不碰） | ✅ 工业 AI / 双脑 Agent 核心能力区（重兵突破） | 为什么对前端转型者极其友好？ |
| :--- | :--- | :--- | :--- |
| **核心矛盾** | 高并发交易扣库存（双十一秒杀 `10w TPS` 行锁争抢） | **多模态工业数据融合检索**（秒级 DCS 曲线 + PDF 规程切片 + 联锁拓扑图 + 状态快照） | 你不需要调优内核锁参数，关键是像设计前端状态树一样划清**各存储引擎的职责边界** |
| **SQL 考察重点** | 超复杂存储过程、触发器、跨分片分布式事务 | **SQL 窗口函数计算时序滑窗特征**、`CTE` 结构化查询、`JSONB` 动态载荷、`ON CONFLICT` 幂等写入、**Text-to-SQL 安全防护** | 窗口函数本质就是声明式的数组 `.slice().reduce()`，前端工程师看一眼就能建立直觉 |
| **主流关系引擎** | 重度依赖 MySQL 5.7 / 8.0 | 全面拥抱 **`PostgreSQL 16`（AI 时代的事实标准）** 与本地零运维神器 **`SQLite (WAL)`** | 一套 PostgreSQL 可同时装下关系表、`JSONB` 文档、`pgvector` 向量与 `TimescaleDB` 时序 |
| **非结构化与时序** | 几乎只用关系表硬扛一切 | 熟练调度 **向量库（RAG）+ 工业 TSDB / DuckDB（左脑时序）+ 图数据库（多跳归因）+ Redis Stream（实时流）** | 这些新兴 AI 数据栈大家都在同一起跑线，甚至很多传统 Java 后端也只懂 MySQL 不懂向量与 TSDB |

> [!WARNING]
> **前端转工业 AI 的「数据库三条反内卷铁律」**
> 1. **铁律一：绝不拿一把锤子敲所有钉子**。在面试官面前说出“我把反应釜每秒 5000 个温度点存进 MySQL，再把联锁因果图存进向量库”，会直接被一票否决。掌握**“五种异构数据库在双脑 Agent 里的协同边界”**，胜过背熟一百条八股文。
> 2. **铁律二：坚守「开发态嵌入式轻装、交付态企业级升配」双轨制**。手握个人 `2核4G` 云服务器时，用 `SQLite (WAL) + DuckDB/Parquet + SQLite-vec/Chroma + NetworkX + Redis Alpine` 在 `< 300 MB` 内存下跑通全栈闭环；去化工厂或钢厂私有化驻场（`32G/64G` 服务器）时，通过仓储层接口无缝切换至 `PostgreSQL 16 + TDengine/TimescaleDB + Milvus 2.5 + Neo4j`。
> 3. **铁律三：严守 ISA-95 工业安全红线**。对底层 L1/L2 的 DCS/SCADA 时序库坚持 **100% 物理只读**；对 L3 MES 业务库的 Text-to-SQL 施加 **AST 语法树硬拦截**；对任何检修工单回写强制执行 **人工审批（HITL）+ 唯一幂等键防重**。

---

### 1.2 化工与钢铁「双脑 Agent」五大异构数据库全景数据流向图

在化工旗舰项目 **`ChemGuard Copilot`（聚合反应釜防飞温预警台）** 与钢铁旗舰项目 **`SteelTwin OpsAgent`（高炉悬料与连铸漏钢诊断智能体）** 中，“左脑（确定性数值/机理/时序 ML）”与“右脑（非结构化规程 RAG + 多跳因果图谱 + LLM 编排）”是如何调度五大数据库的？请看下面这张全链路架构分工图：

```mermaid
flowchart TB
    subgraph OTLayer["🏭 化工与钢铁物理产线数据源 (ISA-95 L1-L3)"]
        DCS["📈 DCS / SCADA 高频遥测流｜反应釜 TI-101/PI-102 · 连铸结晶器热电偶 (1Hz-10Hz)"]
        DOCS["📑 非结构化工业文档库｜SOP操作规程 · 跨页SIS联锁表 · HAZOP报告 · 冶金国标"]
        TOPO["🕸️ 工艺设备与联锁台账｜P&ID管线连接 · 传感器归属 · 阀门动作逻辑"]
        MES["🗂️ MES / LIMS 生产业务数据｜炉次/釜批号 · 钢水成分化验 · 排产计划 · 检修工单"]
    end

    subgraph FiveDBs["🗄️ 工业双脑 Agent「五大异构数据库」协同底座"]
        direction TB
        DB3["⏱️ 第三站：工业时序与列式分析库｜生产态: TDengine (超级表) / TimescaleDB · 2核4G实战: DuckDB + Parquet"]
        DB2["🧲 第二站：混合向量检索引擎｜生产态: Milvus 2.5 / pgvector · 2核4G实战: SQLite-vec / ChromaDB"]
        DB4["🧭 第四站：多跳知识图谱存储｜生产态: Neo4j (Cypher) · 2核4G实战: NetworkX + SQLite 三元组"]
        DB1["🏛️ 第一站：关系型与多模中枢库｜生产态: PostgreSQL 16 (JSONB) · 2核4G实战: SQLite 3 (WAL模式)"]
        DB5["⚡ 第五站：高并发流与削峰队列｜全环境标配: Redis 7 (Stream 断线续传 + ARQ 队列 + 语义缓存 + 分布式锁)"]
    end

    subgraph AgentBrain["🧠 LangGraph 双脑智能体内核 + CopilotKit (AG-UI) 工作台"]
        LeftBrain["🔬 左脑：时序清洗与异常检测｜滑窗斜率提取 · IsolationForest · ONNX 预测"]
        RightBrain["📚 右脑：混合 RAG 与多跳归因｜Pre-filter 现行规程召回 · 3跳故障传播链追踪"]
        SafeSQL["🛡️ 受控 Text-to-SQL 与幂等执行器｜sqlglot AST 拦截 · Checkpointer 挂起审批 · 防重回写"]
        Frontend["🖥️ 前端三栏副驾驶工作台｜ECharts 实时曲线 · AntV G6 因果图 · HITL 班长签批卡"]
    end

    DCS -->|"秒级只读采集 / 历史压缩归档"| DB3
    DOCS -->|"异步解析分块 + 双路编码"| DB2
    TOPO -->|"实体关系抽取 / 确定性导入"| DB4
    MES <-->|"只读业务视图 / 幂等工单回写"| DB1

    DB3 -->|"毫秒级窗口特征与异常片段"| LeftBrain
    DB2 -->|"bge-m3 稠密 + BM25 稀疏召回"| RightBrain
    DB4 -->|"冷却水失压 → 飞温 → SIS联锁链"| RightBrain
    DB1 <-->|"Checkpointer 状态恢复 / 只读查询"| SafeSQL
    DB5 <-->|"ARQ 异步任务 / XADD 逐帧流缓存"| AgentBrain

    LeftBrain & RightBrain & SafeSQL ==>|"SSE / AG-UI 实时协议"| Frontend
```

为了让你一眼看清“什么数据该放进哪个库”，以及“放错库会引发什么灾难”，请熟记下方 **五大数据库职责边界速查总表**：

| 数据库类别 | 核心解决什么问题？ | 化工 / 钢铁典型落库数据 | 生产级主流选型 | `2核4G` 轻量化选型 | ❌ 常见错配灾难（面试高频扣分项） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. 关系型与多模库** | 强一致 ACID 事务、复杂业务关联、Agent 状态机持久化、受控报表统计 | 用户权限、知识库文件台账、LangGraph `checkpoints`、MES 检修工单、评测基准表 | **`PostgreSQL 16`** | **`SQLite 3 (WAL)`** | 把每秒几千条传感器原始流水直接 `INSERT` 进业务表，一个月撑爆索引拖死工单接口 |
| **2. 向量数据库** | 高维语义近似最近邻（ANN）搜索 + 关键词稀疏检索混合召回 | SOP 操作步骤切片、跨页联锁表行级语义句、历史事故调查报告向量（`1024` 维） | **`Milvus 2.5`** / **`pgvector`** / **`Qdrant`** | **`SQLite-vec`** / **`ChromaDB`** | 不加元数据前置过滤（Pre-filter），导致已作废的旧版联锁温度被按高相似度召回 |
| **3. 时序与列式库** | 超高吞吐按时间顺序写入、高倍列压缩、毫秒级时间窗口降采样聚合 | 反应釜 `TI-101` 秒级温度、高炉风压差、连铸结晶器双排热电偶热流序列 | **`TDengine`** / **`TimescaleDB`** / **`InfluxDB`** | **`DuckDB + Parquet`** | 用 Python `for` 循环把百万行 CSV 全读进 Pandas 算均值，瞬间打爆 `4GB` 物理内存 |
| **4. 图数据库** | 实体间复杂拓扑建模、未知跳数的因果传播路径遍历与最短路径溯源 | `公用工程管网 → 换热器 → 反应釜 → 测点 → SIS联锁号 → 切断阀 → 应急SOP` | **`Neo4j`** / **`NebulaGraph`** | **`NetworkX + SQLite`** / **`LightRAG`** | 用关系表写 5 层自连接 `JOIN` 查连锁故障波及范围，SQL 晦涩难懂且无法灵活扩展跳数 |
| **5. 内存流与键值库** | 毫秒级流事件缓冲、长耗时任务异步削峰、高频缓存与并发互斥控制 | Agent 流式输出帧 `run:events:{id}`、PDF 解析任务队列、取消信号、工单防并发锁 | **`Redis 7`** | **`Redis 7 Alpine`**（限额 `96MB`） | 把 SSE 流直接绑死在单次 HTTP 连接上，车间平板 Wi-Fi 一抖动，生成一半的诊断报告全丢 |

---

### 1.3 前端熟悉概念 1:1 秒懂映射表（十分钟打通任督二脉）

作为资深前端工程师，你早已在浏览器端、Node.js 构建工具链和复杂单页应用中用过这五大数据库的“同构思想”。用下面这张 **1:1 概念映射表** 完成心智迁移，你的学习速度将直接翻三倍：

| 你早已滚瓜烂熟的前端概念 | 工业 AI 后端数据库对应物 | 底层同构逻辑与秒懂迁移指南 |
| :--- | :--- | :--- |
| **`LocalStorage` / `IndexedDB`** | **`SQLite 3`（开启 `WAL` 预写日志模式）** | 同样是无需独立守护进程的单文件本地存储！开启 `WAL` 后支持“一写多读不互锁”，是 `2核4G` 单机部署与边缘工控网关的黄金标配 |
| **`Prisma` / `TypeORM` + `Zod`** | **`SQLAlchemy 2.0 Async` + `Pydantic v2`** | `SQLAlchemy` 负责类型安全的异步表映射与连接池管理（类似 Prisma Client），`Pydantic` 负责出入参序列化与大模型 JSON Schema 强约束 |
| **`Array.slice(i-5, i).reduce(...)`** | **`SQL 窗口函数 OVER (PARTITION BY ... ORDER BY ...)`** | 不用写循环改变数组长度！窗口函数就像给每一行数据开了一个“前后观察滑动视窗”，一句 SQL 直接算出传感器移动均值与前序差值 `LAG()` |
| **`Fuse.js` 前端模糊权重搜索** | **`BM25` 稀疏倒排 + `HNSW` 稠密向量混合索引** | `Fuse.js` 只能做字面模糊匹配；混合向量库一边用 `BM25` 死死咬住 `TI-101` 精确位号，一边用 `HNSW` 理解“飞温”与“反应失控放热”的深层同义关系 |
| **`DOM 树` / `Vue Router 路由图` / `AST`** | **`属性图谱（Property Graph）` 与 `Neo4j Cypher`** | 图数据库里的节点就是带 `dataset` 属性的 DOM 元素，有向边就是事件冒泡/组件引用链；`Cypher` 语言用 `(a)-[:CAUSES*1..3]->(b)` 像写 CSS 选择器一样查因果链！ |
| **`EventEmitter` / `ReadableStream` + `BullMQ`** | **`Redis Stream (XADD / XREAD)` + `ARQ` 异步队列** | `Redis Stream` 就是带持久化历史游标的可重放 `ReadableStream`（刷新页面传上次的 `stream_id` 就能接着收帧）；`ARQ` 就是 Python 协程版的超轻量 `BullMQ` |
| **`JS 动态嵌套对象 + Map 索引`** | **`PostgreSQL JSONB` + `GIN` 倒排索引** | 既保留了关系表的主键外键严谨性，又允许把不同钢种、不同工艺配方的动态扩展字段存进二进制 `JSONB` 列，还能对 JSON 内部任意键值建毫秒级索引！ |

---

## 第二章：五大数据库核心必学知识点与化工/钢铁代码级实战

### 2.1 第一站：关系型与多模基石 —— `SQLite (WAL)` 与 `PostgreSQL 16`

关系型数据库是整个工业 Agent 系统的“定海神针”。无论是用户鉴权、知识库文档解析状态、评测实验账本，还是 LangGraph 的多轮对话记忆快照与 MES 工单审计，全都要落在关系库里。

#### 2.1.1 源码活教材拆解：智途 `knowledge-llm` 的企业级建模智慧

打开本地参考项目 `knowledge-llm` 的 `backend/package/yuxi/storage/postgres/` 目录，你会看到两个极具含金量的 ORM 模型文件——`models_knowledge.py` 与 `models_business.py`。里面藏着三个可直接照搬进你简历项目的工业级设计技巧：

1. **一套 ORM 代码无缝兼容本地 `SQLite` 与生产 `PostgreSQL`（多方言自适应）**
   在 `models_knowledge.py` 第 20 行，作者写了极其优雅的一行类型声明：
   ```python
   from sqlalchemy import JSON
   from sqlalchemy.dialects.postgresql import JSONB

   # 本地 SQLite 测试时自动退化为普通 JSON 文本；连上生产 PostgreSQL 16 时自动升级为高性能二进制 JSONB！
   JSON_VALUE = JSON().with_variant(JSONB, "postgresql")
   ```
   凭借这行代码，`KnowledgeBase` 表里的 `embed_info`、`query_params` 以及 `KnowledgeFile` 表里的 `processing_params` 实现了零改码跨库迁移。

2. **内容哈希防重（`content_hash`）与评测闭环三剑客**
   在 `models_knowledge.py` 中，`knowledge_files` 表专门设计了带索引的 `content_hash = Column(String(128), index=True)`，当工程师重复上传同一份 80 页的《聚合釜操作规程》时，秒级比对 SHA-256 哈希即可拦截重复 OCR 与向量化开销；同时内置了 `evaluation_benchmarks` → `evaluation_results` → `evaluation_result_details` 三张关联表，把每次调优 RAG 后的 `gold_chunk_ids`、`retrieved_chunks` 与得分持久化落盘——这正是告别“凭感觉调 Prompt”的工程底座。

3. **PostgreSQL 部分唯一索引（Partial Unique Index）与请求级幂等键**
   在 `models_business.py` 的 `AgentConfig`（智能体部门配置表）与 `AgentRun`（智能体运行记录表）中，展示了两个高阶约束：
   - **部分唯一索引**：通过 `Index("uq_agent_configs_department_agent_default", "department_id", "agent_id", unique=True, postgresql_where=is_default.is_(True))`，从数据库物理层面保证“同一个车间部门下，同一个 Agent 允许存 10 套备选配置（`is_default=False`），但**永远最多只能有 1 套默认激活配置（`is_default=True`）**”！
   - **运行任务防重幂等键**：`agent_runs` 表强制声明 `request_id = Column(String(64), unique=True, index=True, nullable=False)`，前端因车间网络卡顿连发两次相同请求时，数据库直接拦截第二次重复创建。

#### 2.1.2 必学核心 SQL 四件套（化工与钢铁真实业务 SQL 现场演练）

放弃背诵冷门语法，前端转工业 AI 只需要把以下 **SQL 四件套** 练到肌肉记忆，就能通杀 95% 的面试手撕 SQL 与工程开发需求：

##### ① 多表关联与公共表表达式 `CTE (WITH ... AS)` —— 告别面条式嵌套子查询
前端写异步逻辑讲究把回调地狱拆成清晰的 `const step1 = await ...; const step2 = await ...`。SQL 里的 `WITH ... AS` 就是完全相同的模块化管道！例如在钢铁场景下，联合炉次主表、钢水化验表与板坯缺陷表，筛出近 7 天 `Q345R` 容器钢中磷含量偏高且出现表面裂纹的异常炉次：

```sql
-- 模块化第一步：筛选近 7 天 Q345R 钢种且终点磷含量 P > 0.015% 的风险炉次
WITH high_phosphorus_heats AS (
    SELECT
        h.heat_no,                  -- 炉次号，如 '261205088'
        h.converter_id,             -- 转炉号，如 'BOF-2'
        h.tapping_temp_c,           -- 出钢温度 (℃)
        a.p_pct,                    -- 磷质量分数 (%)
        a.s_pct                     -- 硫质量分数 (%)
    FROM mes_steel_heats AS h
    INNER JOIN lims_ladle_analyses AS a ON h.heat_no = a.heat_no
    WHERE h.steel_grade = 'Q345R'
      AND h.created_at >= NOW() - INTERVAL '7 days'
      AND a.p_pct > 0.015
),
-- 模块化第二步：汇总每个炉次在连铸坯表检仪捕获的裂纹缺陷数
defect_summary AS (
    SELECT
        heat_no,
        COUNT(*) AS crack_count,
        MAX(severity_level) AS max_severity
    FROM vision_slab_defects
    WHERE defect_type IN ('纵裂纹', '角部横裂纹')
    GROUP BY heat_no
)
-- 最终输出：清晰关联并按风险等级降序排列，直接喂给 SteelTwin Agent 归因
SELECT
    hp.heat_no,
    hp.converter_id,
    hp.tapping_temp_c,
    hp.p_pct,
    COALESCE(ds.crack_count, 0) AS crack_count,
    COALESCE(ds.max_severity, 'NONE') AS max_severity
FROM high_phosphorus_heats AS hp
LEFT JOIN defect_summary AS ds ON hp.heat_no = ds.heat_no
ORDER BY crack_count DESC, hp.p_pct DESC;
```

##### ② 工业神器：SQL 窗口函数 `OVER()` —— 一句 SQL 算出反应釜 `TI-101` 滑动均值与升温斜率！
很多初学者算传感器趋势时，习惯 `SELECT *` 拉几十万行到 Python 里跑循环，既慢又占内存。利用 SQL 窗口函数 `AVG() OVER` 与前向偏移函数 `LAG() OVER`，数据库内核一次顺序扫描即可直接吐出 **滑动滤波均值、控制残差与一阶升温速率（`℃/min`）**：

```sql
-- 现场实战：针对聚合反应釜温度位号 TI-101（每 10 秒采样一条），直接提取左脑异常检测特征
SELECT
    tag_id,
    ts,
    pv AS current_temp_c,                                     -- 当前实测温度 PV (℃)
    sv AS target_temp_c,                                      -- 工艺设定温度 SV (℃)
    ROUND((pv - sv)::numeric, 2) AS control_error_c,          -- 1. 瞬时控制偏差 (PV - SV)

    -- 2. 计算过去 6 个采样点（含当前点，即 1 分钟滑窗）的移动平均温度，滤除热电偶毛刺噪点
    ROUND(
        AVG(pv) OVER (
            PARTITION BY tag_id
            ORDER BY ts
            ROWS BETWEEN 5 PRECEDING AND CURRENT ROW
        )::numeric, 2
    ) AS rolling_1m_avg_c,

    -- 3. 取 6 个点之前（1 分钟前）的温度，直接算出“每分钟一阶升温斜率 (℃/min)”！
    ROUND(
        (
            (pv - LAG(pv, 6) OVER (PARTITION BY tag_id ORDER BY ts))
            / NULLIF(
                EXTRACT(EPOCH FROM (ts - LAG(ts, 6) OVER (PARTITION BY tag_id ORDER BY ts))) / 60.0,
                0
            )
        )::numeric, 2
    ) AS temp_slope_c_per_min
FROM dcs_sensor_samples
WHERE unit_id = 'R-101'
  AND tag_id IN ('TI-101', 'TI-102')
  AND ts >= NOW() - INTERVAL '30 minutes'
ORDER BY tag_id, ts DESC;
```

> [!TIP]
> **面试秒杀亮点**
> 当面试官问“怎么快速判断化工反应釜是否存在早期飞温（失控放热）征兆？”时，告诉他：**不仅看绝对温度 `PV > 185℃`（那时往往已经晚了），更要用窗口函数实时监控一阶升温斜率 `temp_slope_c_per_min > 2.5 ℃/min` 且夹套冷却水调节阀开度已达 `95%+`！** 一句话尽显工业现场老手功底。

##### ③ `ON CONFLICT DO NOTHING / DO UPDATE` —— 模拟 MES 检修工单 100% 幂等防重
在 LangGraph 工具调用或网络抖动自动重试时，如果 Agent 执行了两次创建工单请求，车间班组就会收到两张一模一样的“拆检 `XV-203A` 气动切断阀”工单，引发严重调度混乱。利用唯一业务幂等键 + `ON CONFLICT`（SQLite 3.24+ 与 PostgreSQL 语法完全通用！）即可在原子层面根治：

```sql
CREATE TABLE IF NOT EXISTS mes_work_orders (
    order_id         BIGSERIAL PRIMARY KEY,
    idempotency_key  VARCHAR(128) NOT NULL UNIQUE,  -- 由 thread_id + alarm_id + equipment_tag 哈希生成
    equipment_tag    VARCHAR(64)  NOT NULL,         -- 如 'XV-203A'
    fault_summary    TEXT         NOT NULL,
    approved_by      VARCHAR(64)  NOT NULL,         -- HITL 人工审批签字的值班长工号
    extra_payload    JSONB        NOT NULL DEFAULT '{}'::jsonb,
    status           VARCHAR(32)  NOT NULL DEFAULT 'DISPATCHED',
    created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 幂等写入：若重试携带相同 idempotency_key，直接静默忽略或原样返回已存在记录，绝不二次插表！
INSERT INTO mes_work_orders (idempotency_key, equipment_tag, fault_summary, approved_by, extra_payload)
VALUES ('run_9f8a_SIS101_XV203A', 'XV-203A', 'R-101冷却水联锁触发后阀位反馈超时', 'shift_leader_zhang', '{"priority": "P0", "sop_ref": "SOP-R101-4.2"}')
ON CONFLICT (idempotency_key) DO UPDATE
    SET status = mes_work_orders.status  -- 空更新技巧：确保 RETURNING 总能拿到唯一的 order_id
RETURNING order_id, status, created_at;
```

##### ④ `JSONB` 与 `GIN` 倒排索引 —— 高效存储与检索 Agent 动态状态载荷
工业现场不同工段的报警上下文千差万别（高炉看风口压差与炉喉煤气比，反应釜看搅拌电流与引发剂滴加速率）。为每个参数建列会导致上百个稀疏 `NULL` 字段。用 PostgreSQL `JSONB` 配合 `GIN` 索引，既灵活又飞快：

```sql
-- 为工单表的 JSONB 扩展字段创建 GIN 倒排索引（jsonb_path_ops 体积更小、包含查询更快）
CREATE INDEX IF NOT EXISTS idx_work_orders_payload_gin
ON mes_work_orders USING GIN (extra_payload jsonb_path_ops);

-- 毫秒级命中 GIN 索引：查询所有关联了 "SOP-R101-4.2" 且优先级为 "P0" 的历史检修工单
SELECT order_id, equipment_tag, approved_by, created_at
FROM mes_work_orders
WHERE extra_payload @> '{"priority": "P0", "sop_ref": "SOP-R101-4.2"}'::jsonb;
```

#### 2.1.3 Python 工程必考：`SQLAlchemy 2.0 Async` 连接池与 `LangGraph Checkpointer` 原理解析

在 FastAPI 异步网关中操作数据库，最忌讳混用同步驱动（如 `psycopg2` 或标准库 `sqlite3` 直接在 `async def` 里裸跑）把整个 Event Loop 卡死。让我们对照 `knowledge-llm` 源码中的 `yuxi/storage/postgres/manager.py`，掌握生产级双连接池标准范式：

1. **ORM 异步连接池黄金四参数（`create_async_engine` + `asyncpg` / `aiosqlite`）**：
   - `pool_pre_ping=True`：每次从池里借出连接前发一个轻量心跳，防止云数据库防火墙主动掐断闲置长连接导致报错 `ConnectionDoesNotExistError`。
   - `pool_recycle=1800`：每 30 分钟主动轮换重建连接，杜绝内存慢性泄漏。
   - **`expire_on_commit=False`（Python 异步面试高频踩坑点！）**：在 `async_sessionmaker` 中**必须显式设为 `False`**！否则默认 `commit()` 后所有 ORM 对象属性会被标记为过期，后续序列化返回前端读取 `order.order_id` 时会试图触发隐式同步 I/O 懒加载，当场抛出臭名昭著的 `sqlalchemy.exc.MissingGreenlet` 异常！
   - **`SQLite` 本地高并发必开 WAL 模式**：在 `2核4G` 单机使用 `aiosqlite` 时，连接建立钩子务必执行 `PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA busy_timeout=5000;`，彻底告别多线程读写时的 `database is locked`。

2. **`LangGraph Checkpointer`（持久化状态记忆表）底层原理解析**：
   为什么车间班长今天下午 5 点收到 `ChemGuard` 弹出的“紧急降负荷审批卡”，下班关掉电脑、甚至后端容器重启后，第二天早上 8 点点开页面依然能调用 `Command(resume={"action": "approve"})` 从挂起节点无缝往下跑？秘密全在 `AsyncSqliteSaver` / `AsyncPostgresSaver` 自动维护的三张核心表里：

```mermaid
erDiagram
    CHECKPOINTS ||--o{ CHECKPOINT_BLOBS : "存储通道大对象快照"
    CHECKPOINTS ||--o{ CHECKPOINT_WRITES : "记录节点增量写入与中断状态"

    CHECKPOINTS {
        varchar thread_id PK "会话主线ID (对应前端对话ID)"
        varchar checkpoint_ns PK "子图命名空间 (默认空字符串)"
        varchar checkpoint_id PK "单调递增UUIDv6快照号 (支持时间旅行回滚)"
        varchar parent_checkpoint_id "上一跳快照ID (形成状态演进链表)"
        jsonb checkpoint "轻量元数据与通道版本号映射表"
        jsonb metadata "当前步数 step / 触发源 source / 写入节点名"
    }

    CHECKPOINT_BLOBS {
        varchar thread_id PK
        varchar checkpoint_ns PK
        varchar channel PK "State字段名 (如 messages / alarm_ctx)"
        varchar version PK "通道版本号"
        varchar type "序列化格式 (msgpack / json)"
        bytea blob "二进制压缩后的状态值载荷"
    }

    CHECKPOINT_WRITES {
        varchar thread_id PK
        varchar checkpoint_ns PK
        varchar checkpoint_id PK
        varchar task_id PK "当前执行节点任务ID"
        int idx PK "写入序号"
        varchar channel "包含 __interrupt__ 挂起信号通道"
        bytea value "interrupt() 抛出的待班长审批表单详情"
    }
```

> [!WARNING]
> **源码级防坑提醒（来自 `knowledge-llm` 的 `manager.py` 第 75–83 行）**
> `SQLAlchemy` 的异步连接串格式为 `postgresql+asyncpg://user:pwd@host/db`，但官方 `langgraph-checkpoint-postgres` 底层依赖的是原生 `psycopg 3`（`psycopg_pool.AsyncConnectionPool`），它**不认识 `+asyncpg` 后缀，且强依赖 `autocommit=True`**！因此在工程初始化时务必清洗连接串：`conninfo = db_url.replace("+asyncpg", "")`，并传入 `kwargs={"autocommit": True}`。

#### 2.1.4 Agent 核心安全考点：Text-to-SQL 生产级「三道防线」

当车间主任在聊天框提问：“帮我查一下上个月二车间各班组的聚合优等品率和能耗对比”时，Text-to-SQL 是最自然的实现路径。但**绝不允许让大模型直连生产账号裸跑生成的 SQL**！你必须在架构与代码中筑起以下铁桶般的 **三道防线**：

```mermaid
flowchart LR
    UserQ["👨‍💼 车间主任自然语言提问"] --> ViewPrompt["🛡️ 防线二：精选语义视图注入｜仅向 LLM 暴露脱敏视图 DDL + 中文 COMMENT 字典"]
    ViewPrompt --> LLMGen["🤖 LLM 生成候选 SQL"]
    LLMGen --> ASTGuard["🛡️ 防线三：sqlglot AST 语法树硬拦截｜禁写/禁删/禁系统表/禁多语句 + 强制注入 LIMIT 200"]
    ASTGuard -->|"校验不通过"| Reject["🚫 立即熔断拦截并记录审计告警"]
    ASTGuard -->|"纯净 SELECT AST"| ReadOnlyDB["🛡️ 防线一：数据库只读受限角色｜ai_readonly_user + statement_timeout=3s"]
    ReadOnlyDB --> Result["📊 返回结构化统计结果渲染 ECharts"]
```

<details>
<summary><b>💻 点击展开：生产级可直接复用的 Text-to-SQL「三道防线」完整实现代码（PG 权限脚本 + 语义视图 + `sqlglot` AST 守卫）</b></summary>

```sql
-- =====================================================================
-- 【第一道防线：PostgreSQL 引擎级只读账号与 3 秒慢查询硬熔断】
-- =====================================================================
CREATE ROLE ai_readonly_user WITH LOGIN PASSWORD 'Strong_ReadOnly_Pwd_2026!';
REVOKE ALL ON SCHEMA public FROM ai_readonly_user;
GRANT USAGE ON SCHEMA public TO ai_readonly_user;

-- 【第二道防线：创建业务语义视图（屏蔽敏感配方成本列与晦涩物理表名）并注入中文注释】
CREATE OR REPLACE VIEW v_chem_workshop_kpi AS
SELECT
    batch_no,                       -- 生产批号
    workshop_name,                  -- 车间名称（如：聚合一车间、聚合二车间）
    shift_group,                    -- 班组（甲班/乙班/丙班/丁班）
    product_grade,                  -- 产品牌号
    yield_rate_pct,                 -- 优等品收率 (%)
    steam_consumption_ton,          -- 吨产品蒸汽单耗 (t/t)
    batch_finished_at               -- 批次结束时间
FROM mes_raw_production_batches
WHERE is_deleted = FALSE;

COMMENT ON VIEW v_chem_workshop_kpi IS '化工车间批次优等品收率与能耗统计只读视图';
COMMENT ON COLUMN v_chem_workshop_kpi.yield_rate_pct IS '优等品收率百分比，数值范围 0~100';
COMMENT ON COLUMN v_chem_workshop_kpi.steam_consumption_ton IS '每吨合格产品消耗的蒸汽吨数';

-- 仅将该安全视图的 SELECT 权限授予 AI 角色，并锁死单次查询最长 3000ms、锁等待 1000ms！
GRANT SELECT ON v_chem_workshop_kpi TO ai_readonly_user;
ALTER ROLE ai_readonly_user SET statement_timeout = '3000ms';
ALTER ROLE ai_readonly_user SET lock_timeout = '1000ms';
ALTER ROLE ai_readonly_user SET default_transaction_read_only = on;
```

```python
"""
【第三道防线：基于 sqlglot AST 抽象语法树的零信任 SQL 安全守卫】
安装依赖: uv add sqlglot
为什么不用正则匹配 'DROP|DELETE'？因为正则防不住注释绕过、多语句拼接、CTE 内嵌写操作或 pg_sleep() 拒绝服务攻击！
"""
from __future__ import annotations
import sqlglot
from sqlglot import exp

# 仅允许大模型访问的白名单安全视图集合
ALLOWED_VIEWS = {"v_chem_workshop_kpi", "v_steel_yield_daily", "v_mes_equipment_ledger"}
# 严禁调用的危险系统函数（防 DoS 睡眠探测与服务端文件读取）
FORBIDDEN_FUNCTIONS = {"pg_sleep", "pg_read_file", "pg_ls_dir", "lo_import", "lo_export", "dblink"}
# 严禁出现的任何非只读 AST 节点类型
FORBIDDEN_AST_NODES = (
    exp.Insert, exp.Update, exp.Delete, exp.Drop, exp.Alter,
    exp.Create, exp.TruncateTable, exp.Grant, exp.Revoke,
    exp.Command, exp.Copy, exp.Transaction, exp.Set,
)


class UnsafeSQLError(ValueError):
    """当 LLM 生成的 SQL 违反工业只读安全契约时抛出"""


def sanitize_and_rewrite_sql(raw_sql: str, dialect: str = "postgres", max_limit: int = 200) -> str:
    """
    解析 SQL 为 AST 语法树，执行五重安全审计，并强制注入安全行数上限 LIMIT
    """
    cleaned = raw_sql.strip().removeprefix("```sql").removesuffix("```").strip()
    if not cleaned:
        raise UnsafeSQLError("生成的 SQL 为空")

    try:
        statements = sqlglot.parse(cleaned, read=dialect)
    except sqlglot.errors.ParseError as exc:
        raise UnsafeSQLError(f"SQL 语法解析失败: {exc}") from exc

    # 1. 严禁分号拼接多条 SQL 语句（彻底封死 Stacked Queries 注入）
    if len(statements) != 1 or statements[0] is None:
        raise UnsafeSQLError(f"仅允许执行单条 SELECT 查询，检测到 {len(statements)} 条语句")

    ast_root = statements[0]

    # 2. 根节点必须是 SELECT 或 UNION 查询
    if not isinstance(ast_root, (exp.Select, exp.Union)):
        raise UnsafeSQLError(f"根节点必须为 SELECT 查询，实际为: {type(ast_root).__name__}")

    # 3. 深度遍历整棵 AST（含 CTE 和子查询），拦截一切写操作或管理命令节点
    for node in ast_root.walk():
        if isinstance(node, FORBIDDEN_AST_NODES):
            raise UnsafeSQLError(f"检测到高危禁令操作节点: {type(node).__name__}")
        if isinstance(node, exp.Anonymous) and node.name.lower() in FORBIDDEN_FUNCTIONS:
            raise UnsafeSQLError(f"严禁调用高危系统函数: {node.name}")
        if isinstance(node, exp.Func) and node.sql_name().lower() in FORBIDDEN_FUNCTIONS:
            raise UnsafeSQLError(f"严禁调用高危系统函数: {node.sql_name()}")

    # 4. 校验所有引用的真实表名（排除 CTE 临时别名）必须 100% 落在白名单视图内
    cte_aliases = {cte.alias_or_name.lower() for cte in ast_root.find_all(exp.CTE)}
    referenced_tables = {
        tbl.name.lower()
        for tbl in ast_root.find_all(exp.Table)
        if tbl.name.lower() not in cte_aliases
    }
    unauthorized_tables = referenced_tables - ALLOWED_VIEWS
    if unauthorized_tables:
        raise UnsafeSQLError(f"越权访问未授权数据表或系统目录: {sorted(unauthorized_tables)}")

    # 5. 检查并强制注入/收紧顶层 LIMIT，防止一次拉出百万行打爆 LLM Token 与网关内存
    existing_limit = ast_root.args.get("limit")
    if existing_limit is None:
        ast_root = ast_root.limit(max_limit)
    else:
        try:
            limit_val = int(existing_limit.expression.this)
            if limit_val > max_limit:
                ast_root = ast_root.limit(max_limit)
        except (AttributeError, ValueError):
            ast_root = ast_root.limit(max_limit)

    return ast_root.sql(dialect=dialect)
```

</details>

---

### 2.2 第二站：RAG 混合检索引擎 —— `SQLite-vec / Chroma` → `pgvector` → `Milvus 2.5`

关系数据库擅长“精确字段等于某值”，但当操作工焦急地问“釜里温度一直往上涨、夹套水开满了还压不住咋办？”时，规程原文写的是“聚合反应放热失控（飞温）应急处置步骤”，字面关键词几乎没有重合——这就是**向量数据库与双路混合检索**的主场。

#### 2.2.1 源码对标：`knowledge-llm` 中 `milvus.py` 的双路混合架构与工业改良点

在 `knowledge-llm` 的 `yuxi/knowledge/implementations/milvus.py` 中，展示了现代向量数据库极具代表性的 **“单库原生双向量混合检索”** 实现：
- **入库 Schema（第 159–186 行）**：同一张 Collection 里同时定义了 `embedding`（`FLOAT_VECTOR`，`1024` 维 `BAAI/bge-m3` 稠密向量，建 `IVF_FLAT` 索引）和 `content_sparse`（`SPARSE_FLOAT_VECTOR`，绑定 `FunctionType.BM25` 自动对中文 `content` 分词生成稀疏倒排索引 `DAAT_MAXSCORE`）。
- **查询融合（第 658–680 行）**：并发构造两条 `AnnSearchRequest`（均携带 `expr=file_expr` 过滤表达式），通过 `collection.hybrid_search(reqs=[vector_request, bm25_request], rerank=WeightedRanker(0.7, 0.3))` 完成粗排，最后送入 `bge-reranker-v2-m3` 做 Cross-Encoder 精排。
- **工业级必改痛点**：原代码把语义与词法权重默认设成了 `0.7 : 0.3`，且使用通用中文分词器。在化工/钢铁场景下，当提问包含 `TI-101`、`XV-203A` 或钢种 `Q345R` 时，`bge-m3` 稠密向量会把 `TI-101` 和 `TI-102` 映射到极近的向量空间导致“张冠李戴”。**正确做法是：用正则检测到工业位号/牌号时，动态将 `WeightedRanker` 切换为 `(0.35, 0.65)`（词法稀疏优先），或采用无视绝对分值量纲的 `RRFRanker(k=60)`！**

#### 2.2.2 三大面试必考底层原理一次讲透

##### 原理一：三大距离度量公式（`Cosine` vs `IP` vs `L2`）怎么选？

| 度量标识 | 数学本质与几何直觉 | 取值与排序规律 | 工业 Embedding 实战选型铁律 |
| :--- | :--- | :--- | :--- |
| **`COSINE`（余弦相似度）** | 衡量两个高维向量夹角的余弦值，对向量长度（模长）不敏感 | `[-1, 1]`，越接近 `1` 语义越相似 | 最稳妥的通用默认项（`milvus.py` 默认采用 `COSINE`），适合文本长短不一的规程切片 |
| **`IP`（Inner Product 内积）** | 两个向量对应维度相乘求和；**当向量已做 L2 归一化（模长为 1）时，`IP` 与 `COSINE` 数学上 100% 等价！** | 越大越相似 | **`BAAI/bge-m3`、通义 `text-embedding-v3` 输出默认均已归一化**！在大规模检索中选 `IP` 比 `COSINE` 少两次开方除法，CPU SIMD 指令集吞吐更高 |
| **`L2`（欧氏距离）** | 高维空间两点间的直线几何距离 | `[0, +∞)`，越接近 `0` 越相似 | 多用于未归一化的图像特征（如钢板表面缺陷视觉 ResNet/ViT 特征匹配） |

##### 原理二：ANN 索引结构双雄对比（`HNSW` vs `IVF_FLAT / IVF_SQ8`）

为什么向量超过几十万条后不能暴力全表比对（`FLAT`），而要建近似最近邻（ANN）索引？面试常考以下两大流派的内存与延迟权衡：

| 对比维度 | **`HNSW`（分层导航小世界图索引）** | **`IVF_FLAT` / `IVF_SQ8`（倒排聚类分桶索引）** |
| :--- | :--- | :--- |
| **直观工作机理** | 类似“高铁枢纽网 → 省会快线 → 街道小巷”的多层跳表图（顶层步子大快速逼近区域，底层精细搜邻居） | 先用 K-Means 把所有向量聚成 `nlist`（如 `1024`）个簇中心桶；查询时只打开距离最近的 `nprobe`（如 `16`）个桶扫描 |
| **查询速度与召回率** | 🏆 **极快（`< 5 ms`）且召回率极高（`98%+`）**，是 `pgvector`、`Qdrant` 的王牌首选 | 速度中等，召回率取决于 `nprobe / nlist` 比值（`nprobe` 设太小容易漏掉桶边界附近的正确答案） |
| **内存开销账本** | ⚠️ **吃内存大户**！除原始向量外，每个节点需额外存储多层图边指针（`M=16` 时内存膨胀约 `1.5x ~ 2.0x`） | 💰 **省内存利器**！`IVF_FLAT` 几乎无额外图指针开销；`IVF_SQ8` 将 `float32` 量化为 1 字节 `uint8`，内存立省 **`70%~75%`**！ |
| **关键调优参数** | 建索引：`M`（每层最大邻居数，常用 `16`）、`efConstruction`（建图搜索宽度，常用 `128~200`）；查询：`ef`（常用 `64~128`） | 建索引：`nlist`（聚类桶数，经验公式 `4 * sqrt(N)`）；查询：`nprobe`（探测桶数，常用 `16~64`） |

##### 原理三（化工生死线）：`Metadata Pre-filtering`（前置硬过滤）vs `Post-filtering`（后置过滤）

这是工业知识库面试**必问的压轴夺命考题**！假设化工厂知识库里有 `10,000` 条历史规程切片（其中 `9,500` 条是已废止归档的旧规程 `effective_status = "deprecated"`，只有 `500` 条是 2026 现行有效规程 `effective_status = "active"`）：

```mermaid
flowchart TB
    subgraph BadFlow["❌ 错误做法：Post-filtering（先纯向量 Top-K，后在 Python 里 if 过滤）"]
        B1["1. 忽略状态，直接在 10,000 条向量里搜 Top-5"] --> B2["2. 返回的 5 条恰好全是措辞相似的 2021 废止旧规程!"]
        B2 --> B3["3. Python 代码执行 if status == 'active' 过滤"]
        B3 --> B4["💥 灾难后果：5 条全被滤掉，最终返回 0 条结果（Agent 失明胡编）！或者忘了过滤直接把废止联锁值吐给工人！"]
    end

    subgraph GoodFlow["✅ 工业标准：Pre-filtering（引擎内核级前置/融合硬过滤）"]
        G1["1. 先对标量索引执行 WHERE effective_status = 'active' AND workshop = '聚合一车间'"] --> G2["2. 生成 500 条合法候选集的 Bitset 位图掩码"]
        G2 --> G3["3. HNSW / IVF 在遍历图节点时仅计算掩码为 1 的合法现行切片"]
        G3 --> G4["🎯 完美交付：100% 召回满额 5 条全部处于现行有效状态的权威规程！"]
    end
```

> [!CAUTION]
> **架构师避坑警告：`pgvector` 版本陷阱！**
> 如果你在生产环境使用 `PostgreSQL + pgvector`，请务必确保升级到 **`pgvector >= 0.8.0`** 并开启迭代索引扫描（`SET hnsw.iterative_scan = relaxed_order;`）！在老版本 `pgvector 0.5/0.6` 中，带高选择率 `WHERE` 条件的 `ORDER BY embedding <=> $1 LIMIT 5` 可能会在 HNSW 固定步数内凑不够满足条件的 5 条记录（本质退化成了局部后置过滤），升级 `0.8.0+` 后引擎会自动沿 HNSW 图继续向外层迭代扩展搜索，直到凑齐满足过滤条件的 `Top-K` 为止！

#### 2.2.3 向量数据库三级演进选型决策树（从 `2核4G` 到亿级集群）

```mermaid
flowchart TD
    Start["🧭 工业 RAG 向量存储选型起点"] --> Q1{"部署服务器内存与切片规模？"}
    Q1 -->|"个人 2核4G 云服务器 / 边缘工控盒 (≤ 50 万切片)"| Tier1["🟢 轻骑兵方案：SQLite-vec + FTS5 (或嵌入式 ChromaDB)｜常驻内存 ≤ 60MB，单文件零容器开销；或直连 Zilliz Cloud 免费 Serverless"]
    Q1 -->|"工厂车间级私有化服务器 16G-64G (50 万 - 1000 万切片)"| Tier2["🔵 政企黄金方案：PostgreSQL 16 + pgvector (halfvec) + ParadeDB (BM25)｜强烈推荐「一库三用」！省掉独立向量库容器，业务元数据与切片天然共享 ACID 事务"]
    Q1 -->|"集团多基地知识中台 (≥ 1000 万 - 10 亿切片)"| Tier3["🟣 超大规模方案：Milvus 2.5 分布式集群 或 Qdrant (Rust)｜像 knowledge-llm 一样采用原生稠密 + BM25 稀疏双索引 + 独立扩缩容"]
```

<details>
<summary><b>💻 点击展开：`pgvector 0.8.0+` 半精度 `halfvec`（内存立省 50%）+ 前置硬过滤 + 位号感知动态混合检索实战代码</b></summary>

```sql
-- 1. 启用 pgvector 0.8.0+ 扩展，使用 halfvec(1024) 半精度浮点存储 bge-m3 向量（精度损失 < 0.2%，HNSW 索引内存直接减半！）
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS kb_industrial_chunks (
    chunk_id          VARCHAR(64) PRIMARY KEY,
    parent_id         VARCHAR(64) NOT NULL,
    workshop          VARCHAR(64) NOT NULL,
    effective_status  VARCHAR(16) NOT NULL DEFAULT 'active',  -- 'active' | 'deprecated'
    equipment_tags    TEXT[]      NOT NULL DEFAULT '{}',      -- 如 ARRAY['R-101', 'TI-101', 'XV-203A']
    content           TEXT        NOT NULL,
    embedding         halfvec(1024) NOT NULL
);

-- 2. 创建复合标量索引（支撑 Pre-filtering）+ GIN 位号数组索引 + HNSW 半精度内积索引
CREATE INDEX IF NOT EXISTS idx_chunks_active_workshop ON kb_industrial_chunks (effective_status, workshop);
CREATE INDEX IF NOT EXISTS idx_chunks_tags_gin ON kb_industrial_chunks USING GIN (equipment_tags);
CREATE INDEX IF NOT EXISTS idx_chunks_hnsw_ip ON kb_industrial_chunks USING hnsw (embedding halfvec_ip_ops)
WITH (m = 16, ef_construction = 128);
```

```python
import re
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

RE_TAG = re.compile(r"\b(?:TI|PI|FI|LI|XV|HV|SIS|R|E|BF|CCM)-\d{2,4}[A-Z]?|Q\d{3}[A-Z]{0,2}\b")

async def hybrid_retrieve_active_sop(
    session: AsyncSession,
    query_text: str,
    query_vec: list[float],
    workshop: str,
    top_k: int = 5,
) -> list[dict]:
    """工业级安全召回：开启 pgvector 0.8 迭代扫描 + active 前置硬过滤 + 位号精确命中动态提权"""
    detected_tags = RE_TAG.findall(query_text.upper())
    # 若识别出精确位号/钢种，赋予位号数组重叠极高加分 (0.45)，严防 TI-101 漂移到 TI-102！
    tag_boost_weight = 0.45 if detected_tags else 0.0

    await session.execute(text("SET LOCAL hnsw.iterative_scan = relaxed_order;"))
    sql = text("""
        SELECT
            chunk_id,
            parent_id,
            content,
            equipment_tags,
            (embedding <#> CAST(:qvec AS halfvec(1024))) * -1.0 AS ip_sim,
            CASE WHEN equipment_tags && :qtags THEN :boost ELSE 0.0 END AS exact_tag_boost
        FROM kb_industrial_chunks
        WHERE effective_status = 'active'
          AND workshop = :workshop
        ORDER BY ((embedding <#> CAST(:qvec AS halfvec(1024))) * -1.0 +
                  CASE WHEN equipment_tags && :qtags THEN :boost ELSE 0.0 END) DESC
        LIMIT :top_k;
    """)
    vec_literal = "[" + ",".join(f"{v:.6f}" for v in query_vec) + "]"
    rows = await session.execute(
        sql,
        {"qvec": vec_literal, "qtags": detected_tags, "boost": tag_boost_weight, "workshop": workshop, "top_k": top_k},
    )
    return [dict(r._mapping) for r in rows]
```

</details>

---

### 2.3 第三站：化工与钢铁 JD 杀手锏 —— 工业时序数据库（TSDB）与 `DuckDB` 列式分析

翻开任何一家化工、钢铁、电力或高端装备企业的 AI 工程师招聘启事，几乎都会写着：**“熟悉 DCS / SCADA 工业时序数据处理，了解 TDengine / InfluxDB / TimescaleDB 等时序数据库者优先”**。绝大多数纯互联网转型的候选人在这里直接卡壳——而这恰恰是你弯道超车的黄金杀手锏！

#### 2.3.1 算清物理硬账：为什么普通 MySQL 存 DCS 秒级传感器测点一个月就会查崩？

让我们用一座中型精细化工厂（或一条现代化板坯连铸产线）的真实数据规模做一道算术题：
- 假设产线接入 **`5,000` 个传感器位号（Tag）**（涵盖反应釜温度 `TI`、压力 `PI`、流量 `FI`、液位 `LI`、调节阀开度 `MV`、连铸结晶器热电偶等），采样频率为 **`1 秒/次（1 Hz）`**；
- **每日新增行数**：`5,000 × 86,400 秒 = 4.32 亿行/天`；
- **每月新增行数**：`4.32 亿 × 30 天 = 129.6 亿行/月`！

如果你试图把这 `129.6 亿行` 塞进传统的 `MySQL InnoDB` 普通表里，系统会在两周内遭遇 **四重毁灭性雪崩**：

| 崩溃根源 | 传统行式数据库（如 MySQL InnoDB）的物理瓶颈 | 专用工业时序数据库（TSDB）的降维打击解法 |
| :--- | :--- | :--- |
| **1. 写入放大与页分裂** | 5,000 个测点交叉并发写入，若按 `(tag_id, ts)` 建复合 B+ 树索引，不同 `tag_id` 散落在磁盘不同数据页，引发疯狂的随机 I/O 与页分裂，写入吞吐骤降 90% | 采用 **LSM-Tree** 或 **一测点一连续分块文件**，内存缓冲后纯顺序追加写盘（Sequential Append），单机轻松扛住百万点/秒写入 |
| **2. 磁盘空间爆炸** | 行式存储把每行的表头、事务 ID、回滚指针和重复位号字符串存了上百亿遍，压缩率极低，一个月吃掉数 TB 昂贵 SSD | **列式存储 + 时序专用编码**：时间戳列用 `Delta-of-Delta` 二阶差分压缩，浮点数值列用 `Gorilla XOR / ZSTD` 压缩，磁盘体积直接缩小至 **`1/10 ~ 1/20`**！ |
| **3. 聚合查询慢如蜗牛** | 左脑 Agent 想画 `TI-101` 过去 7 天每分钟均值曲线，MySQL 需要从混杂着其他 4,999 个测点的海量行记录里逐页捞数据，耗时几十秒 | 同一测点数据在物理上紧密相邻，且内置 **时间桶预聚合（Continuous Aggregates / Rollup）**，查 7 天分钟级曲线仅需 **`10 ~ 30 ms`** |
| **4. 历史数据清理锁表** | 执行 `DELETE FROM dcs_data WHERE ts < ...` 会产生天量 Undo/Redo 日志、锁死业务读写，甚至留下一堆磁盘空洞碎片 | 按时间窗口自动分片（Chunk / VNode），过期历史分片直接执行操作系统级 **`DROP Chunk / 删除底层文件`**，毫秒级瞬间释放空间且零锁表！ |

#### 2.3.2 工业现场三大主流 TSDB 必知架构（面试一开口就是资深内行！）

去工业企业面试，你不需要精通所有 TSDB 的运维命令，但必须对以下 **三大主流工业时序库的核心架构差异** 对答如流：

```mermaid
flowchart TB
    subgraph TDengineArch["🇨🇳 国内工业出场率 No.1：TDengine「超级表 STable + 一测点一子表」架构"]
        ST["📋 超级表 st_reactor_sensors｜定义公共采集列 (ts, pv, sv, quality) + 静态标签 Tags (workshop, unit_id, medium)"]
        Sub1["📄 子表 dcs_r101_ti101｜Tag: 一车间 / R-101 / 釜顶温度｜物理连续顺序追加"]
        Sub2["📄 子表 dcs_r101_pi102｜Tag: 一车间 / R-101 / 釜内压力｜物理连续顺序追加"]
        Sub3["📄 子表 dcs_r102_ti101｜Tag: 一车间 / R-102 / 釜顶温度｜物理连续顺序追加"]
        ST -->|"模板派生与跨设备标签聚合"| Sub1 & Sub2 & Sub3
    end

    subgraph TimescaleArch["🐘 PostgreSQL 生态融合王者：TimescaleDB「超表 Hypertable 自动时间分块」架构"]
        HT["📋 逻辑超表 dcs_measurements｜对外呈现为一张标准 PostgreSQL 表，支持与 MES 工单表直接 JOIN"]
        C1["🧊 Chunk 1 (昨日冷分块)｜已自动转为列式高倍压缩 (节省 92% 空间)"]
        C2["🔥 Chunk 2 (今日热分块)｜内存热索引高速写入 + time_bucket 连续物化聚合"]
        HT -->|"按时间戳自动路由分区"| C1 & C2
    end
```

##### 1️⃣ `TDengine 3.x`（涛思数据 —— 国内化工、钢铁、电力、石化驻场出场率极高）
- **灵魂架构（必背！）**：独创 **“一个数据采集点一张独立子表（One Table Per Tag/Device）+ 同类型设备共用一张超级表（Super Table, STable）”**。
  - **单点极致性能**：`R-101` 的釜温测点 `dcs_r101_ti101` 独占一张子表，它每秒产生的温度值在磁盘数据块中 100% 物理连续且按时间戳天然有序，查单点历史趋势几乎等于直接顺序读内存数组！
  - **群体秒级聚合**：当车间主任想统计“聚合一车间所有反应釜过去 1 小时的最高温度”时，只需对超级表 `st_reactor_sensors` 按静态标签 `WHERE workshop = '聚合一车间'` 发起查询，引擎自动并行汇总命中的子表。
- **核心 SQL 一眼看懂**：
  ```sql
  -- 1. 创建反应釜传感器超级表（采集数值列 + TAGS 静态元数据标签）
  CREATE STABLE IF NOT EXISTS st_reactor_sensors (
      ts       TIMESTAMP,
      pv       FLOAT,       -- 实测过程值
      sv       FLOAT,       -- 设定目标值
      quality  TINYINT      -- OPC UA 信号质量码 (192=Good)
  ) TAGS (
      workshop VARCHAR(32),
      unit_id  VARCHAR(32),
      tag_type VARCHAR(16)
  );

  -- 2. 写入时使用 USING 自动按模板懒创建子表（采集网关零建表心智负担！）
  INSERT INTO dcs_r101_ti101 USING st_reactor_sensors TAGS ('聚合一车间', 'R-101', 'TEMP')
  VALUES (NOW, 182.6, 175.0, 192);

  -- 3. 工业高频降采样查询：按 1 分钟时间窗口（INTERVAL）+ 线性插值填充缺失值（FILL）统计均值与峰值
  SELECT _wstart AS window_start, AVG(pv) AS avg_temp, MAX(pv) AS max_temp, SPREAD(pv) AS temp_range
  FROM st_reactor_sensors
  WHERE unit_id = 'R-101' AND tag_type = 'TEMP' AND ts >= NOW - 1h
  PARTITION BY TBNAME
  INTERVAL(1m) FILL(LINEAR);
  ```

##### 2️⃣ `TimescaleDB`（基于 PostgreSQL 插件 —— IT 与 OT 数据融合首选）
- **灵魂架构**：如果你的政企客户已经部署了 PostgreSQL，装上 `TimescaleDB` 扩展只需执行一句 `SELECT create_hypertable('dcs_samples', by_range('ts', INTERVAL '1 day'));`，普通表瞬间变身为自动按天切分 Chunk、过期自动转列式压缩（`90%+` 压缩率）的工业超表！
- **最大工程优势**：**零跨库割裂感**！你可以用标准 SQL 的 `time_bucket('1 minute', ts)` 把秒级连铸结晶器热电偶温差算出来后，在同一条 SQL 里直接 `JOIN` 旁边的 PostgreSQL `mes_steel_heats` 炉次表查当时的钢种牌号与拉速！
- **核心 SQL 一眼看懂**：
  ```sql
  -- TimescaleDB 招牌：time_bucket 毫秒级分桶降采样 + LOCF（取前一个有效值填充采样空隙）
  SELECT
      time_bucket_gapfill('1 minute', ts) AS bucket_1m,
      tag_id,
      locf(AVG(pv)) AS avg_pv,
      MAX(pv) - MIN(pv) AS peak_to_peak_diff
  FROM dcs_samples
  WHERE tag_id = 'CCM1_TC_ROW1_04'
    AND ts BETWEEN NOW() - INTERVAL '2 hours' AND NOW()
  GROUP BY bucket_1m, tag_id
  ORDER BY bucket_1m ASC;
  ```

##### 3️⃣ `InfluxDB`（海外引进产线与设备网关常见）
- **3 分钟厘清四个面试高频名词**：
  - `Measurement`：相当于 SQL 里的表名（如 `reactor_telemetry`）；
  - **`Tag`（建立倒排索引的维度键值，全部存为字符串）**：如 `unit_id="R-101"`、`sensor_type="TI"`，用于 `WHERE` 快速过滤与 `GROUP BY`；
  - **`Field`（不建索引的实际测量数值）**：如 `pv=182.4`、`mv=96.5`；
  - ⚠️ **经典避坑必答点（高基数爆炸 Series Cardinality Explosion）**：在 InfluxDB 1.x / 2.x 中，**严禁把连续变化的浮点数、毫秒时间戳、批次 UUID 或工单号放进 `Tag` 里**！否则索引时间线（Series）数量呈指数级爆炸，几小时内把服务器内存彻底撑爆（注：最新的 `InfluxDB 3.0 IOx` 已底层重构为 Rust + Apache Arrow + Parquet 列式引擎并原生支持标准 SQL）。

#### 2.3.3 `2核4G` 零守护内存王牌实战：`DuckDB + Parquet` 毫秒级时序引擎

理解了三大工业 TSDB 后，回到你手头的 **`2核4G` 个人云服务器**：难道为了跑通田纳西-伊斯曼化工过程数据集（TEP，百万行 × 52 个过程变量）和钢铁连铸产线异常回放，我们还得在 4G 小机器上硬塞一个常驻几百 MB 的 TSDB 容器吗？

**完全不需要！请祭出当代数据工程界的超级瑞士军刀：`DuckDB` + `Apache Parquet`！**
- **为什么它是 `2核4G` 神器？** `DuckDB` 被誉为“OLAP 分析界的 SQLite”——它是一个直接 `import duckdb` 嵌入在 Python 进程内的 C++ 向量化列式引擎，**无独立守护进程、空闲时常驻内存 `0 MB`**！配合高压缩列式存储文件 `.parquet`（它甚至无需把文件全读进内存，只按列读取需要的 `TI-101` 数据块并下推时间过滤谓词 Predicate Pushdown），在 2 核 CPU 上扫完 **200 万行** 传感器数据算滑窗斜率仅需 **`25 ms`**！

<details>
<summary><b>💻 点击展开：`2核4G` 直接可跑的 `DuckDB + Parquet` 化工/钢铁百万行时序转换与窗口特征提取实战代码</b></summary>

```python
"""
安装依赖: uv add duckdb pyarrow
功能: 1) 流式将大型化工 TEP / 钢铁传感器 CSV 转为 ZSTD 高压缩 Parquet（磁盘省 85%，内存峰值 < 80MB）
      2) 零常驻守护内存，用 DuckDB 原生 SQL 毫秒级提取左脑滑窗均值、标准差、升温斜率与 Z-Score 异常点
"""
from __future__ import annotations
from pathlib import Path
import duckdb


class EdgeTimeSeriesStore:
    def __init__(self, parquet_dir: str = "./data/ts_parquet"):
        self.parquet_dir = Path(parquet_dir)
        self.parquet_dir.mkdir(parents=True, exist_ok=True)
        # 限制 DuckDB 单次查询最大工作内存为 256MB、线程数为 2，完美契合 2核4G 容器红线！
        self.conn = duckdb.connect(database=":memory:")
        self.conn.execute("SET memory_limit = '256MB';")
        self.conn.execute("SET threads = 2;")

    def convert_csv_to_parquet(self, csv_path: str, dataset_name: str) -> Path:
        """零 Pandas 内存爆炸：由 DuckDB 流式读取 CSV 并压缩输出为列式 Parquet"""
        out_file = self.parquet_dir / f"{dataset_name}.parquet"
        self.conn.execute(
            f"""
            COPY (
                SELECT
                    CAST(ts AS TIMESTAMPTZ) AS ts,
                    CAST(unit_id AS VARCHAR) AS unit_id,
                    CAST(tag_id AS VARCHAR)  AS tag_id,
                    CAST(pv AS DOUBLE)       AS pv,
                    CAST(sv AS DOUBLE)       AS sv
                FROM read_csv_auto('{csv_path}', header=True)
                ORDER BY unit_id, tag_id, ts
            ) TO '{out_file.as_posix()}' (FORMAT PARQUET, COMPRESSION ZSTD, ROW_GROUP_SIZE 100000);
            """
        )
        return out_file

    def extract_window_features(self, dataset_name: str, tag_id: str, lookback_minutes: int = 60) -> list[dict]:
        """直接对磁盘 Parquet 做列裁剪 + 谓词下推 + 滑动窗口异常特征计算（< 30 ms）"""
        parquet_glob = (self.parquet_dir / f"{dataset_name}.parquet").as_posix()
        query = """
        WITH base_window AS (
            SELECT
                ts,
                tag_id,
                pv,
                sv,
                pv - sv AS residual,
                AVG(pv) OVER w_short AS ma_6pt,
                STDDEV_SAMP(pv) OVER w_long AS std_30pt,
                AVG(pv) OVER w_long AS mean_30pt,
                pv - LAG(pv, 6) OVER (PARTITION BY tag_id ORDER BY ts) AS delta_1min
            FROM read_parquet($1)
            WHERE tag_id = $2
              AND ts >= (SELECT MAX(ts) FROM read_parquet($1)) - ($3 || ' minutes')::INTERVAL
            WINDOW
                w_short AS (PARTITION BY tag_id ORDER BY ts ROWS BETWEEN 5 PRECEDING AND CURRENT ROW),
                w_long  AS (PARTITION BY tag_id ORDER BY ts ROWS BETWEEN 29 PRECEDING AND CURRENT ROW)
        )
        SELECT
            strftime(ts, '%Y-%m-%d %H:%M:%S') AS ts_str,
            ROUND(pv, 2) AS pv,
            ROUND(residual, 2) AS residual,
            ROUND(ma_6pt, 2) AS ma_6pt,
            ROUND(COALESCE(delta_1min, 0.0), 3) AS slope_per_min,
            ROUND(
                CASE WHEN COALESCE(std_30pt, 0) > 1e-6 THEN (pv - mean_30pt) / std_30pt ELSE 0.0 END,
                2
            ) AS z_score
        FROM base_window
        ORDER BY ts ASC;
        """
        cursor = self.conn.execute(query, [parquet_glob, tag_id, lookback_minutes])
        columns = [desc[0] for desc in cursor.description]
        return [dict(zip(columns, row)) for row in cursor.fetchall()]
```

</details>

---

### 2.4 第四站：多跳因果推理 —— 轻量图存储（`NetworkX + SQLite` / `LightRAG`）与 `Neo4j (Cypher)`

#### 2.4.1 为什么 5 层 SQL JOIN 在工业故障溯源面前力不从心？

设想化工厂中控室突然弹出一条紧迫提问：
> **“公用工程循环冷却水总管压力 `PI-001` 跌破 `0.22 MPa`，会波及下游哪几台聚合反应釜？可能引发什么工艺偏差？会触发哪几条 `SIS` 安全仪表联锁动作关闭哪些切断阀？当班操作工必须立刻执行哪份应急 SOP 章节？”**

让我们对比一下 **传统关系型 SQL 多表 JOIN** 与 **图数据库遍历** 的天壤之别：
- **关系型 SQL 的痛苦**：你需要把 `pipes`、`heat_exchangers`、`reactors`、`sensors`、`hazop_deviations`、`sis_interlocks`、`valves`、`sop_sections` 足足 **7～8 张表** 连写一串 `INNER JOIN`；更致命的是，工业管网中的因果传导跳数是不固定的（有的支路 2 跳到釜，有的经二级换热器 4 跳到釜），在 SQL 里只能写晦涩且极难优化的递归查询 `WITH RECURSIVE`。
- **图数据库的降维打击**：图数据库采用 **免索引邻接（Index-Free Adjacency）**，每个实体节点直接持有指向邻居节点的物理内存指针。无论全图有 1 万个节点还是 1 亿个节点，顺着边做 `*1..5` 变长多跳遍历只与局部连通子图大小有关，耗时恒定在 **`1 ~ 5 ms`**！

```mermaid
flowchart LR
    CW["💧 公用管网节点｜PI-001 冷却水总管失压"] -->|":SUPPLIES_COOLANT"| E101["🔄 换热设备｜E-101 R-101夹套换热器"]
    E101 -->|":COOLS"| R101["⚗️ 核心设备｜R-101 聚合反应釜"]
    R101 -->|":HAS_SENSOR"| TI101["🌡️ 仪表位号｜TI-101 釜内温度 ≥ 185℃"]
    TI101 -->|":TRIGGERS_INTERLOCK"| SIS101["🚨 安全联锁｜SIS-101 高高限跳车 (2oo3)"]
    SIS101 -->|":ACTUATES_VALVE (CLOSE)"| XV203["🔧 切断阀｜XV-203A 单体进料气动阀"]
    SIS101 -->|":ACTUATES_VALVE (OPEN)"| HV104["🔧 泄放阀｜HV-104 紧急氮气破空泄压阀"]
    SIS101 -->|":GOVERNED_BY_SOP"| SOP42["📖 现行规程｜SOP-CHEM-2026 第4.2节 失冷飞温处置"]
```

#### 2.4.2 30 分钟速通 `Neo4j Cypher` 核心 5 大必考句式

前端同学千万别被 `Cypher` 吓到——它是全世界最直观的“画图式查询语言”：**圆括号 `(n:Label)` 代表节点，方括号 `-[r:TYPE]->` 代表有向边**！熟记以下 **5 大核心句式**，足以应对所有知识图谱技术面试：

```cypher
// =========================================================================
// 句式 1：【幂等建图 MERGE】创建/更新化工设备、仪表、SIS联锁与应急SOP节点及关系
// （工程铁律：生产环境一律用 MERGE 替代 CREATE，防止重复导入产生克隆脏节点！）
// =========================================================================
MERGE (cw:UtilityPipe {tag: 'PI-001'})
  ON CREATE SET cw.name = '一车间循环冷却水总管', cw.low_alarm_mpa = 0.25
MERGE (r:Equipment {tag: 'R-101'})
  ON CREATE SET r.name = '1号高压聚合反应釜', r.workshop = '聚合一车间'
MERGE (ti:Sensor {tag: 'TI-101'})
  ON CREATE SET ti.unit = '℃', ti.hh_trip = 185.0
MERGE (sis:Interlock {code: 'SIS-101'})
  ON CREATE SET sis.voting_logic = '2oo3', sis.level = 'SIL2'
MERGE (xv:Valve {tag: 'XV-203A'})
  ON CREATE SET xv.fail_safe = 'FC (故障关)'
MERGE (sop:SOPSection {doc_code: 'SOP-R101-2026', section: '4.2'})
  ON CREATE SET sop.title = '冷却水中断及飞温紧急停车规程', sop.effective_status = 'active'

MERGE (cw)-[:SUPPLIES_COOLANT]->(r)
MERGE (r)-[:HAS_SENSOR]->(ti)
MERGE (ti)-[:TRIGGERS_INTERLOCK {threshold: '>=185℃'}]->(sis)
MERGE (sis)-[:ACTUATES_VALVE {target_action: 'CLOSE'}]->(xv)
MERGE (sis)-[:GOVERNED_BY_SOP]->(sop);

// =========================================================================
// 句式 2：【精确单跳匹配 MATCH + WHERE】查询 SIS-101 联锁触发的所有阀门及目标动作
// =========================================================================
MATCH (sis:Interlock {code: 'SIS-101'})-[act:ACTUATES_VALVE]->(v:Valve)
RETURN sis.code AS interlock, v.tag AS valve_tag, act.target_action AS required_action, v.fail_safe AS fail_mode;

// =========================================================================
// 句式 3：【多跳变长因果遍历 *1..5】当 PI-001 冷却水失压时，一键推演 1~5 跳内波及的所有联锁与现行 SOP！
// =========================================================================
MATCH path = (root:UtilityPipe {tag: 'PI-001'})-[*1..5]->(target)
WHERE (target:Interlock OR (target:SOPSection AND target.effective_status = 'active'))
RETURN [n IN nodes(path) | coalesce(n.tag, n.code, n.section)] AS causal_chain,
       length(path) AS hop_depth;

// =========================================================================
// 句式 4：【故障最短传播路径 shortestPath】车间同时报出 PI-001 低压与 XV-203A 关闭，瞬间还原两者间的因果链！
// =========================================================================
MATCH (startNode {tag: 'PI-001'}), (endNode {tag: 'XV-203A'}),
      p = shortestPath((startNode)-[*..6]-(endNode))
RETURN [n IN nodes(p) | labels(n)[0] + ':' + coalesce(n.tag, n.code)] AS shortest_fault_path,
       [r IN relationships(p) | type(r)] AS relation_types;

// =========================================================================
// 句式 5：【图拓扑度中心性统计 COUNT】找出全厂连接下游联锁最多的 Top-5“高危单点故障公用设施”
// =========================================================================
MATCH (u:UtilityPipe)-[:SUPPLIES_COOLANT*1..3]->(:Equipment)-[:HAS_SENSOR]->(:Sensor)-[:TRIGGERS_INTERLOCK]->(sis:Interlock)
RETURN u.tag AS utility_tag, u.name AS utility_name, COUNT(DISTINCT sis) AS impacted_sis_count
ORDER BY impacted_sis_count DESC
LIMIT 5;
```

#### 2.4.3 `2核4G` 聪明人的双轨打法：云端 Aura 免费沙箱练 `Cypher` + 本地 `50MB` `NetworkX + SQLite` 跑线上闭环！

> [!WARNING]
> **算清 JVM 内存生死账：千万别往 `2核4G` 里硬塞 Neo4j Docker！**
> `Neo4j` 底层运行在 Java 虚拟机（JVM）之上，哪怕是一张空图，启动容器后的 JVM Heap + PageCache 稳态内存也会瞬间吞掉 **`1.2 GB ~ 2.0 GB`**！这正是 `knowledge-llm` 团队在私有化交付 Commit `2783ee3` 中被迫忍痛砍掉原版知识图谱的根本原因。

作为兼具架构智慧与成本意识的转型工程师，请采用以下 **“零成本双轨制打法”**：
1. **学习与面试展示轨（`0` 本地内存）**：前往 Neo4j 官方申请永久免费的 **`Neo4j AuraDB Free` 云实例**（支持 20 万节点 / 40 万条边），用 `neo4j` Python 驱动把上面的化工/钢铁联锁脚本灌进去，在官方 Bloom / Browser 可视化界面跑通 5 大 Cypher 句式并截图放进项目文档——面试官问会不会 Neo4j 和 Cypher？你有实打实的云端生产级实证！
2. **`2核4G` 线上旗舰常驻轨（仅占 `< 50 MB` 内存）**：一座大型化工厂或连铸车间的核心设备、仪表、联锁与 SOP 实体总数通常只有 **`3,000 ~ 30,000` 个节点**！在 `2核4G` 服务器上，用 **`SQLite` 两张关系表（`kg_nodes`、`kg_edges` 持久化落盘）+ Python 进程内 `NetworkX MultiDiGraph`（启动时毫秒级加载进内存做 BFS/最短路径遍历，或搭配 `LightRAG` 轻量存储）**，不仅查询延迟 `< 2 ms`，而且直接吐出标准 `{nodes, edges}` JSON 唤醒前端现成的 `@antv/g6` 渲染故障传播高亮动画！

<details>
<summary><b>💻 点击展开：`2核4G` 仅占 `38MB` 内存的 `SQLite + NetworkX` 工业联锁因果图引擎（直接对接前端 `@antv/g6`）</b></summary>

```python
"""
安装依赖: uv add networkx
设计精髓: SQLite WAL 负责 ACID 落盘与增量更新，NetworkX MultiDiGraph 负责内存毫秒级多跳遍历与最短故障链追踪
"""
from __future__ import annotations
import json
import sqlite3
import networkx as nx


class LiteIndustrialGraphStore:
    def __init__(self, db_path: str = "./data/industrial_kg.sqlite3"):
        self.db_path = db_path
        self.graph = nx.MultiDiGraph()
        self._init_sqlite_and_hydrate()

    def _init_sqlite_and_hydrate(self) -> None:
        with sqlite3.connect(self.db_path) as conn:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute("""
                CREATE TABLE IF NOT EXISTS kg_nodes (
                    node_id TEXT PRIMARY KEY,
                    label   TEXT NOT NULL,
                    props   TEXT NOT NULL DEFAULT '{}'
                );
            """)
            conn.execute("""
                CREATE TABLE IF NOT EXISTS kg_edges (
                    src_id   TEXT NOT NULL,
                    dst_id   TEXT NOT NULL,
                    rel_type TEXT NOT NULL,
                    props    TEXT NOT NULL DEFAULT '{}',
                    PRIMARY KEY (src_id, dst_id, rel_type)
                );
            """)
            for node_id, label, props in conn.execute("SELECT node_id, label, props FROM kg_nodes"):
                self.graph.add_node(node_id, label=label, **json.loads(props))
            for src, dst, rel, props in conn.execute("SELECT src_id, dst_id, rel_type, props FROM kg_edges"):
                self.graph.add_edge(src, dst, key=rel, rel_type=rel, **json.loads(props))

    def upsert_relation(self, src: tuple[str, str, dict], rel_type: str, dst: tuple[str, str, dict], edge_props: dict | None = None) -> None:
        src_id, src_label, src_p = src
        dst_id, dst_label, dst_p = dst
        e_p = edge_props or {}
        with sqlite3.connect(self.db_path) as conn:
            conn.executemany(
                "INSERT INTO kg_nodes(node_id, label, props) VALUES (?, ?, ?) "
                "ON CONFLICT(node_id) DO UPDATE SET label=excluded.label, props=excluded.props;",
                [(src_id, src_label, json.dumps(src_p, ensure_ascii=False)),
                 (dst_id, dst_label, json.dumps(dst_p, ensure_ascii=False))],
            )
            conn.execute(
                "INSERT INTO kg_edges(src_id, dst_id, rel_type, props) VALUES (?, ?, ?, ?) "
                "ON CONFLICT(src_id, dst_id, rel_type) DO UPDATE SET props=excluded.props;",
                (src_id, dst_id, rel_type, json.dumps(e_p, ensure_ascii=False)),
            )
        self.graph.add_node(src_id, label=src_label, **src_p)
        self.graph.add_node(dst_id, label=dst_label, **dst_p)
        self.graph.add_edge(src_id, dst_id, key=rel_type, rel_type=rel_type, **e_p)

    def trace_downstream_impact(self, root_tag: str, max_hops: int = 4) -> dict:
        """替代 Neo4j [*1..4] 变长因果查询，直接输出前端 @antv/g6 标准渲染格式"""
        if root_tag not in self.graph:
            return {"nodes": [], "edges": []}
        sub_nodes = set(nx.single_source_shortest_path_length(self.graph, root_tag, cutoff=max_hops).keys())
        sub_g = self.graph.subgraph(sub_nodes)
        return {
            "nodes": [{"id": n, **data} for n, data in sub_g.nodes(data=True)],
            "edges": [
                {"source": u, "target": v, "label": data.get("rel_type", k), **data}
                for u, v, k, data in sub_g.edges(keys=True, data=True)
            ],
        }
```

</details>

---

### 2.5 第五站：高并发流与异步队列 —— `Redis 7`（结合 `ARQ` 与 `Redis Stream`）

很多前端同学对 Redis 的印象还停留在“存验证码和登录 Session 的 `GET / SET` 键值缓存”。但在生产级 AI Agent 架构（如本地活教材 `knowledge-llm` 的 `yuxi/services/run_queue_service.py` 与 `run_worker.py`）中，仅占几十 MB 内存的 **`Redis 7`** 一肩挑起了 **四大高可用重任**：

```mermaid
sequenceDiagram
    autonumber
    actor Pad as 车间巡检平板 (弱网环境)
    participant API as FastAPI 网关
    participant Redis as Redis 7 (Stream + ARQ + Lock)
    participant Worker as ARQ 异步 Worker (LangGraph)

    Pad->>API: 1. 点击发起异常诊断 (携带 request_id)
    API->>Redis: 2. SET NX PX 分布式锁防并发重复触发 + ARQ 入队任务
    API-->>Pad: 3. 返回 run_id 并建立 SSE 流订阅
    Redis->>Worker: 4. 异步拉起 process_agent_run(run_id)
    loop 每 100ms 或满 512 字符批量刷盘 (ChunkedEventWriter)
        Worker->>Redis: 5. XADD run:events:{run_id} * event_type loading payload {...}
        Redis-->>API: 6. XREAD BLOCK 实时读取增量事件帧
        API-->>Pad: 7. 推送 AG-UI / SSE 增量事件 (如 seq: 1733401200500-0)
    end
    Note over Pad,API: ⚡ 突发状况：操作工走进反应釜钢结构盲区，Wi-Fi 闪断 5 秒后重连！
    Pad->>API: 8. 重连请求携带游标 ?after_seq=1733401200500-0
    API->>Redis: 9. XREAD STREAMS run:events:{run_id} 1733401200500-0
    Redis-->>Pad: 10. 毫秒级补齐断网 5 秒内生成的全部工具调用与文字，一字不丢！
```

#### 拆解生产级 Agent 必学的 Redis 四大核心武器

1. **武器一：`Redis Stream`（`XADD` / `XREAD`）—— 车间弱网“断线重连不断流”**
   - **痛点**：普通 Demo 直接在 FastAPI 路由函数里 `yield` 大模型流。一旦车间巡检平板切换基站或用户手滑刷新浏览器，HTTP 连接断开，正在执行到第 4 步的 LangGraph 推理直接报 `CancelledError` 前功尽弃！
   - **`knowledge-llm` 源码级解法**：在 `run_worker.py` 中，Agent 在独立后台 Worker 里运行，通过 `ChunkedEventWriter` 缓冲器（每满 `100 ms` 或累积 `512` 个字符 flush 一次，将 Redis 写入 IOPS 降低 90%！）执行 `XADD run:events:{run_id}` 写入持久化消息流并设置 `7200 秒` 过期时间；前端重连时只需传上一次收到的 Stream ID（如 `after_seq="1733401200500-0"`），后端调用 `XREAD` 从该游标往后无缝续传！

2. **武器二：`ARQ` 轻量异步任务队列 + `Key & Pub/Sub` 毫秒级双保险中断**
   - **为什么选 `ARQ` 淘汰 `Celery`？** 传统 `Celery` 偏同步架构、配置繁琐且 Worker 内存占用高达数百 MB；而 `arq` 原生基于 Python `asyncio` + `redis.asyncio` 打造，单 Worker 协程并发处理文档解析（`Docling` 切块 + 批量调 Embedding API）和智能体后台运行，空载仅占 `~45 MB` 内存。
   - **优雅中止黑科技（`run_queue_service.py` 第 114–153 行）**：当用户发现提问写错了位号点击“停止生成”按钮时，API 同时执行 `SET run:cancel:{run_id} "1" EX 1800`（持久化标志防漏收）和 `PUBLISH run:cancel:ch {run_id}`（实时广播唤醒），Worker 里的守护协程在 `0.2 秒` 内捕获信号立即 `cancel()` 挂起的大模型请求，瞬间止损算力费用！

3. **武器三：工业高频问答精确缓存与语义缓存（Semantic Cache）**
   - **实战策略**：车间早晚交接班时，常有不同班组询问完全相同的指标（如“`Q345R` 连铸结晶器过热度控制标准是多少？”）。在 Redis 中先用 `SHA256(normalized_query + kb_version)` 做 `O(1)` 精确命中缓存；若需进阶语义缓存，务必加上 **“提取出的工业位号/钢种集合必须 100% 相等 + 向量余弦相似度 `≥ 0.96`”** 双重门禁（严防把问 `TI-101` 的问题误命中 `TI-102` 的缓存答案！）。

4. **武器四：高危审批与工单派发分布式互斥锁（`SET NX PX` + Lua 原子解锁）**
   - **场景**：中控大屏和班长手机同时收到了同一条“高炉悬料减风审批卡片”，两人几乎在同一毫秒点击“确认执行”。利用 Redis 原子锁，确保同一时刻只有一个请求能进入下游执行器：

```python
import uuid
from redis.asyncio import Redis

# Lua 原子释放锁脚本：只有确认锁里的随机 token 属于自己时才 DEL，绝不误删别人的锁！
UNLOCK_LUA_SCRIPT = """
if redis.call("get", KEYS[1]) == ARGV[1] then
    return redis.call("del", KEYS[1])
else
    return 0
end
"""

async def acquire_interlock_approval_lock(redis: Redis, alarm_id: str, ttl_ms: int = 10000) -> str | None:
    """获取高危联锁审批互斥锁：成功返回锁持有者唯一 token，已被他人抢占则返回 None"""
    lock_key = f"lock:hitl_approve:{alarm_id}"
    owner_token = uuid.uuid4().hex
    acquired = await redis.set(lock_key, owner_token, nx=True, px=ttl_ms)
    return owner_token if acquired else None

async def release_interlock_approval_lock(redis: Redis, alarm_id: str, owner_token: str) -> bool:
    lock_key = f"lock:hitl_approve:{alarm_id}"
    deleted = await redis.eval(UNLOCK_LUA_SCRIPT, 1, lock_key, owner_token)
    return bool(deleted)
```

---

## 第三章：按「周区间」无缝嵌入 3–6 个月总路线的学习课表

> [!CAUTION]
> **学习方法最高禁令：切忌脱产孤立啃数据库！**
> 很多跨界学习者最大的败笔，就是把主线项目搁置在一边，花整整一个月按顺序看《PostgreSQL 教程》《Milvus 视频》《Neo4j 入门》《Redis 设计与实现》——看到第 3 周前面全忘了，还没写出一行 Agent 代码就挫败弃坑！
>
> **最科学的策略是“按周区间随用随学、用实战项目倒逼数据库落地”**：将五大数据库精准拆解嵌入你 **16 周标准总路线（3 个月极速版按 `0.75x` 压缩周次，6 个月稳健版按 `1.5x` 展开周次）** 的五个对应工程阶段中！

### 3.1 五大周区间嵌入全景路线图（拒绝孤立脱节）

```mermaid
flowchart LR
    W1_2["🗓️ 第 1–2 周｜关系基石｜SQLite WAL + PG 16 + SQLAlchemy 2.0 异步池"] --> W3_5["🗓️ 第 3–5 周｜左脑时序｜DuckDB + Parquet 实战 + 三大工业 TSDB 架构"]
    W3_5 --> W6_7["🗓️ 第 6–7 周｜右脑向量｜SQLite-vec / Chroma → pgvector / Milvus 混搜"]
    W6_7 --> W8_9["🗓️ 第 8–9 周｜因果图谱｜Neo4j Cypher 云沙箱 + 50MB NetworkX+SQLite"]
    W8_9 --> W10_13["🗓️ 第 10–13 周｜流与安全｜Redis 7 Stream/ARQ + Checkpointer + 受控SQL"]
```

---

### 3.2 分周区间深度学习清单、实操小实验与通关标准（DoD）

#### 🗓️ 区间一：`第 1–2 周` —— `SQLite (WAL)` 与 `PostgreSQL 16` 异步工程基础
- **对应主线阶段**：第一阶段（Python AI 工程化、FastAPI 异步网关与 `2核4G` 首航）
- **数据库专项投入时长**：共 **`8 – 10 小时`**（分摊在两周的 3 个晚上 + 周末半天）
- **核心必学清单**：
  1. 精读本地 `knowledge-llm` 源码中的 `models_knowledge.py`、`models_business.py` 与 `storage/postgres/manager.py`；
  2. 掌握 `SQLAlchemy 2.0` 现代类型注解写法（`Mapped[str]`、`mapped_column`）、`create_async_engine` 连接池配置与 `expire_on_commit=False` 防坑机制；
  3. 练熟 `CTE (WITH ... AS)`、`JSONB` + `GIN` 索引，以及 `INSERT ... ON CONFLICT DO NOTHING/UPDATE` 幂等写入语法；
  4. 掌握 `SQLite` 开启 `PRAGMA journal_mode=WAL;` 单文件高并发配置。
- **🧪 本周实操小实验**：
  在本地用 `aiosqlite`（配置 WAL 模式）和 `2核4G` Docker 上的 `postgres:16-alpine` 分别跑通一套 **《工业异常告警与模拟 MES 检修工单仓储层》**，用 `asyncio.gather` 并发模拟 20 次携带相同 `idempotency_key` 的工单写入请求，验证数据库严格只生成 1 条工单记录。
- **✅ 通关自检标准（DoD）**：
  - [ ] FastAPI 路由全程无任何同步阻塞 DB 调用，`ruff check` 零警告；
  - [ ] 改一行环境变量 `DATABASE_URL` 即可在本地 `sqlite+aiosqlite` 与云端 `postgresql+asyncpg` 之间零改码无缝切换。

---

#### 🗓️ 区间二：`第 3–5 周` —— `DuckDB / Parquet` 列式分析与工业时序库（TSDB）
- **对应主线阶段**：第二阶段（化工与钢铁工业数据工程、左脑特征提取与轻量时序 ML）
- **数据库专项投入时长**：共 **`10 – 12 小时`**（每周约 `3.5 小时`）
- **核心必学清单**：
  1. 彻底吃透 **SQL 窗口函数**（`AVG / STDDEV / MIN / MAX / LAG / LEAD OVER (PARTITION BY ... ORDER BY ... ROWS BETWEEN ...)`），用 SQL 替代低效的 Pandas 逐行循环；
  2. 掌握 `DuckDB` 进程内连接、内存限额控制（`SET memory_limit='256MB'`）与 `.parquet` 列式 ZSTD 压缩转换、列裁剪与谓词下推原理；
  3. 建立工业三大 TSDB 架构认知：画得出 **`TDengine` 超级表（STable）+ 一测点一子表模型**、写得出 **`TimescaleDB` 的 `time_bucket()` 降采样 SQL**、讲得清 **`InfluxDB` 的 `Tag` vs `Field` 高基数防爆红线**。
- **🧪 本周实操小实验**：
  1. 下载田纳西-伊斯曼化工数据集（TEP）与连铸结晶器热电偶模拟 CSV（约 `100 万行`），用 `DuckDB` 转为 `.parquet`，对比转换前后磁盘体积（见证从 `120 MB` 缩至 `~16 MB`）；
  2. 编写单条 `DuckDB` 窗口函数 SQL，在 `< 30 ms` 内算出反应釜 `TI-101` 的 1 分钟移动均值、一阶升温斜率与 `3σ` 异常点，直接喂给你的 `IsolationForest` / `LSTM` 模型；
  3. （选做加分）在本地 MacBook 用 Docker 临时拉起一个 `tdengine/tdengine:3.3` 容器体验 30 分钟超级表 `USING` 自动建子表写入，跑通后即可销毁容器不占服务器资源。
- **✅ 通关自检标准（DoD）**：
  - [ ] 不借助 Pandas 循环，手写一句窗口函数 SQL 算出任意传感器测点的升温斜率与控制残差；
  - [ ] `2核4G` 服务器跑百万行时序回放接口时，Python 进程内存增量稳定 `< 150 MB`、接口 P95 延迟 `< 50 ms`。

---

#### 🗓️ 区间三：`第 6–7 周` —— 向量数据库与混合检索索引（`SQLite-vec / Chroma` → `pgvector / Milvus`）
- **对应主线阶段**：第三阶段前半程（工业复杂文档 ETL、跨页联锁表分块与四级混合检索）
- **数据库专项投入时长**：共 **`10 – 12 小时`**
- **核心必学清单**：
  1. 精读本地 `knowledge-llm` 源码中的 `yuxi/knowledge/implementations/milvus.py`，吃透单 Collection 内 `FLOAT_VECTOR`（稠密）+ `SPARSE_FLOAT_VECTOR`（BM25 稀疏）双路召回与重排流水线；
  2. 掌握三大距离度量（`COSINE` / `IP` / `L2`）与两大 ANN 索引（`HNSW` vs `IVF_FLAT / IVF_SQ8`）的参数调优与内存计算公式；
  3. 死磕 **Metadata Pre-filtering（前置硬过滤）** 与 **自定义工业位号分词 + RRF / 动态权重融合**；
  4. 了解 `PostgreSQL + pgvector (0.8.0+ halfvec)`“一库三用”政企私有化方案。
- **🧪 本周实操小实验**：
  在 `2核4G` 环境用 **`SQLite-vec + SQLite FTS5（挂载 jieba 工业位号自定义词典）`** 或嵌入式 **`ChromaDB`** 存入 10 份化工 SOP 与跨页 SIS 联锁表（故意混入 2 份标记为 `effective_status="deprecated"` 的 2021 作废版规程，里面写着错误的旧跳车温度 `195℃`）。构造 20 条包含近似位号（`TI-101` vs `TI-102`）的测试集，验证 **100% 拦截作废规程且位号精确排第一**！
- **✅ 通关自检标准（DoD）**：
  - [ ] 能脱稿向面试官画出 Post-filtering 导致“零召回”或“旧规程污染”的原理图；
  - [ ] 混合检索模块抽象出统一 `Retriever` 协议，支持配置切换本地 `SQLite-vec/Chroma` 与云端 `Zilliz (Milvus Serverless)` / `pgvector`。

---

#### 🗓️ 区间四：`第 8–9 周` —— 图数据库与多跳因果查询（`Neo4j Cypher` + `NetworkX + SQLite`）
- **对应主线阶段**：第三阶段后半程（工业本体确定性知识图谱、LightRAG 与前端 `@antv/g6` 联动）
- **数据库专项投入时长**：共 **`8 – 10 小时`**
- **核心必学清单**：
  1. 掌握属性图（Property Graph）建模方法，完成化工/钢铁“设备-仪表-工艺偏差-SIS联锁-阀门-应急SOP”六类核心节点与因果边设计；
  2. 在 **Neo4j Aura 免费云沙箱** 亲手敲通 `Cypher` 核心 5 大句式（`MERGE` 幂等建图、`MATCH` 过滤、`*1..4` 变长因果链、`shortestPath` 最短故障路径、`COUNT` 高危枢纽统计）；
  3. 落地 `2核4G` 轻量级 **`SQLite 三元组表 + NetworkX MultiDiGraph`** 双层图引擎。
- **🧪 本周实操小实验**：
  将《`R-101` 反应釜 SIS 因果逻辑矩阵表》解析出的 150 个实体与 280 条联锁边同时导入云端 Neo4j Aura（跑通 Cypher 验证）与本地 `SQLite + NetworkX`（常驻内存仅 `38 MB`），暴露 `/api/kg/subgraph?start_tag=PI-001&max_hops=4` 接口，驱动前端 `@antv/g6` 渲染故障传播红色脉冲路径。
- **✅ 通关自检标准（DoD）**：
  - [ ] 能在白板上默写出 `MATCH p = (a {tag:'PI-001'})-[*1..4]->(b:Interlock)` 变长路径查询；
  - [ ] 本地轻量图引擎 4 跳因果子图查询耗时 `< 10 ms`，内存占用 `< 50 MB`。

---

#### 🗓️ 区间五：`第 10–13 周` —— `Redis 7 Stream / ARQ`、状态机持久化与受控 `Text-to-SQL`
- **对应主线阶段**：第四阶段（LangGraph 状态编排、MCP 服务、CopilotKit AG-UI 与车间 HITL 审批闭环）
- **数据库专项投入时长**：共 **`10 – 12 小时`**
- **核心必学清单**：
  1. 精读本地 `knowledge-llm` 源码中的 `run_queue_service.py` 与 `run_worker.py`，掌握 `Redis Stream (XADD / XREAD)` 游标续传、`ChunkedEventWriter` 批量刷盘与 `ARQ` 异步任务取消机制；
  2. 吃透 LangGraph `AsyncSqliteSaver` / `AsyncPostgresSaver` 底层三张表结构，跑通 `interrupt()` 挂起落库与隔天 `Command(resume=...)` 状态恢复；
  3. 亲手落地 **Text-to-SQL 生产级三道防线**（数据库只读账号超时熔断 + 精选中文注释业务视图 + `sqlglot` AST 语法树校验器）；
  4. 用 Redis `SET NX PX` + Lua 脚本保护 HITL 审批按钮并发互斥。
- **🧪 本周实操小实验**：
  1. 编写 10 条恶意测试 SQL（含 `; DROP TABLE`、`WITH x AS (...) DELETE`、`SELECT pg_sleep(30)`、未加 `LIMIT` 的全表扫描、越权查 `users` 密码表），用 `pytest` 验证你的 `sqlglot` 守卫 **拦截率 100%**；
  2. 在浏览器网络面板手动开启 `Offline` 断网 3 秒再恢复，验证基于 `Redis Stream` `after_seq` 的 Agent 诊断流自动补帧、一字不漏！
- **✅ 通关自检标准（DoD）**：
  - [ ] 容器强制 `docker restart` 重启后，未审批完的车间联锁工单卡片仍能在前端原地点击恢复执行；
  - [ ] Text-to-SQL 工具通过全部 10 项安全红队单测，`Redis 7` 容器稳定运行在 `96 MB` 内存限额内。

> [!TIP]
> **第 14–16 周收官冲刺提示**
> 进入第 14–16 周双旗舰封版与量化评测期后，无需再学新数据库，重点是在 `ChemGuard` 与 `SteelTwin` 上跑通 **五库联动端到端压测**，并将评测分数落入关系库的 `evaluation_results` 表，整理出简历里的量化性能账本！

---

## 第四章：2核4G 云服务器数据库混部「红绿灯」内存账本与高频面试真题

### 4.1 `2核4G` 云服务器数据库混部「红绿灯」选型与内存精算账本

在物理可用净内存仅有 **`3,300 ~ 3,500 MB`** 的 `2核4G` 云服务器上，数据库选型一步踏错就会触发内核 `OOM Killer (Exit Code 137)`。请严格按照以下 **红绿灯清单** 部署你的线上作品集环境：

| 信号灯 | 数据库组件与运行形态 | `2核4G` 稳态常驻内存 | 部署裁决与架构师实操口诀 |
| :---: | :--- | :---: | :--- |
| 🟢 **绿灯（强烈推荐混部）** | **`SQLite 3 (WAL + FTS5 + sqlite-vec)`** | **`0 MB` 独立进程**（随 Python 占 `~25 MB`） | 嵌入式单文件之王！个人旗舰项目关系表 + 轻量向量 + 图谱三元组持久化首选 |
| 🟢 **绿灯（强烈推荐混部）** | **`DuckDB + Parquet` 列式时序库** | **`0 MB` 独立进程**（查询峰值限 `256 MB`） | 替代笨重独立 TSDB 容器，百万行化工 TEP 与钢铁连铸时序特征毫秒级提取 |
| 🟢 **绿灯（强烈推荐混部）** | **`NetworkX` 内存属性图引擎** | **`~35 – 50 MB`**（万级工业节点） | 进程内毫秒级多跳因果遍历，底层变更自动同步刷回 SQLite 持久化表 |
| 🟢 **绿灯（强烈推荐混部）** | **`Redis 7 Alpine` 容器** | **`~35 – 80 MB`**（锁死 `maxmemory 96mb`） | 全栈实时命脉！同时撑起 `Redis Stream` 断线续传、`ARQ` 队列、缓存与分布式锁 |
| 🟢 **绿灯（进阶政企同构）** | **`PostgreSQL 16 Alpine (+ pgvector)`** | **`~140 – 220 MB`**（调优 `shared_buffers=96MB`） | 若想在 `2核4G` 完全复刻政企生产架构，可用精调版单实例 PG 一库兼任关系表 + Checkpointer + 向量库！ |
| 🟡 **黄灯（仅限单开实验）** | **独立 `ChromaDB Server` / 单机 `TDengine` / `TimescaleDB`** | **`350 – 700 MB`** | 适合某一周做专项实验对比时单独开启，用完即停，不宜与全套前后端长期同机挤占内存 |
| 🔴 **红灯（严禁上 2核4G）** | **`Milvus 2.5 Standalone`（含 etcd + MinIO）** | **`2,200 – 3,000 MB+`** | 空载即吃光整机内存！若需测试 `milvus.py`，请直连免费云端 **`Zilliz Cloud Serverless`**（本地 `0 MB`） |
| 🔴 **红灯（严禁上 2核4G）** | **`Neo4j 5 Community`（JVM 容器）** | **`1,300 – 2,200 MB+`** | JVM 堆与页缓存巨兽！请用免费 **`Neo4j Aura 云沙箱`** 练 Cypher，线上跑 `NetworkX + SQLite` |
| 🔴 **红灯（严禁上 2核4G）** | **`Elasticsearch 8`（JVM 容器）** | **`2,000 MB+`** | 工业词法检索直接用 `SQLite FTS5`、PostgreSQL `ParadeDB` 或 Milvus 内置 `BM25` 完美平替 |

<details>
<summary><b>🐳 点击展开：直接可复制上线的 `2核4G` 极限瘦身双数据库编排文件 `docker-compose.db-2c4g.yml`（总内存稳压 `< 280 MB`！）</b></summary>

```yaml
# 文件路径建议: deploy/docker-compose.db-2c4g.yml
# 架构亮点: PostgreSQL 16 (预装 pgvector，一库搞定关系表 + JSONB + LangGraph Checkpointer + HNSW 向量)
#          + Redis 7 Alpine (搞定 Stream 断线续传 + ARQ 队列 + 分布式锁)
#          配合 Python 进程内的 DuckDB (时序 Parquet) + NetworkX (图谱)，五大数据库总常驻内存 < 280MB！

services:
  postgres-ai:
    image: pgvector/pgvector:pg16
    container_name: ind_postgres_2c4g
    restart: unless-stopped
    environment:
      POSTGRES_USER: ind_admin
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:-ChangeMe_IndAI_2026}
      POSTGRES_DB: industrial_copilot
      TZ: Asia/Shanghai
    ports:
      - "127.0.0.1:5432:5432"   # 严禁裸露 0.0.0.0 公网端口防勒索扫描！
    volumes:
      - pg_data:/var/lib/postgresql/data
    # 针对 2核4G 的黄金内核瘦身参数：限制最大连接数与共享缓冲区，杜绝空闲吃内存
    command:
      - "postgres"
      - "-c"
      - "shared_buffers=96MB"
      - "-c"
      - "work_mem=8MB"
      - "-c"
      - "maintenance_work_mem=64MB"
      - "-c"
      - "effective_cache_size=512MB"
      - "-c"
      - "max_connections=40"
    mem_limit: 384m
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"

  redis-stream:
    image: redis:7.4-alpine
    container_name: ind_redis_2c4g
    restart: unless-stopped
    ports:
      - "127.0.0.1:6379:6379"
    volumes:
      - redis_data:/data
    # 开启 AOF 每秒落盘保护队列不丢任务，锁死 96MB 上限并优先淘汰带过期时间的旧缓存键
    command: >
      redis-server
      --appendonly yes
      --appendfsync everysec
      --maxmemory 96mb
      --maxmemory-policy volatile-lru
    mem_limit: 128m
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "2"

volumes:
  pg_data:
  redis_data:
```

</details>

---

### 4.2 工业 AI / Agent 面试高频 8 大数据库真题与满分标准答案

在求职化工、钢铁、能源央国企数字化院及工业大模型公司的技术二面/架构面中，以下 **8 道高频数据库真题** 命中率超过 90%。建议在面试前逐条展开默念演练：

<details>
<summary><b>🎯 真题 1（多模架构边界）：你的工业 Agent 系统里为什么不只用一个 MySQL 或只用一个向量库，而是组合了关系库、时序库、向量库、图数据库和 Redis？它们各自的边界怎么划？</b></summary>

**【面试官考察意图】**：检验你是只会调现成框架 API 的“拼积木新手”，还是真正理解异构工业数据读写特征的架构师。

**【满分回答话术】**：
> “在化工和钢铁这类流程工业场景中，数据的物理形态和访问模式差异极大，强行用单一数据库硬扛会引发严重的性能与准确性灾难。在我的双脑 Agent 架构中，五大数据库严格按读写契约分工：
> 1. **工业时序层（生产用 `TDengine / TimescaleDB`，边缘/轻量环境用 `DuckDB + Parquet`）**：专门承接 DCS/SCADA 每秒数千点的传感器脉冲序列，利用列式压缩与时间窗口函数毫秒级吐出升温斜率和控制残差喂给左脑；
> 2. **混合向量层（`Milvus 2.5` 或 `pgvector + BM25`）**：承接非结构化 SOP 规程和跨页联锁表切片，负责语义理解与位号词法混合召回；
> 3. **图谱存储层（`Neo4j` 或轻量 `NetworkX + SQLite`）**：解决向量库算不清的跨文档多跳拓扑问题，比如从‘冷却水失压’沿 `3~5` 跳确定性推导出受影响的反应釜、触发的 `SIS` 联锁号与切断阀；
> 4. **关系型中枢层（`PostgreSQL 16` / `SQLite WAL`）**：守住强一致 ACID 底线，负责存储业务主数据、LangGraph `Checkpointer` 状态快照、评测基准账本以及经人工审批后的幂等工单回写；
> 5. **实时内存流层（`Redis 7`）**：用 `ARQ` 解耦长耗时 PDF 解析，用 `Redis Stream` 游标缓存实现车间弱网下的 SSE 断线重连不断流。
> 同时在中小规模政企私有化交付时，我会通过仓储抽象层收敛为 **`PostgreSQL（关系 + pgvector + TimescaleDB）+ Redis`** 极简双容器底座，兼顾架构能力与低运维成本。”

</details>

<details>
<summary><b>🎯 真题 2（工业时序库内功）：化工厂 DCS 有上万个传感器测点每秒上报，为什么不能直接写进 MySQL 普通表？请讲讲 TDengine 超级表或 TimescaleDB 超表的底层原理。</b></summary>

**【面试官考察意图】**：直接验证 JD 加分项——是否真的懂工业现场 OT 数据特征，而非只背过互联网电商案例。

**【满分回答话术】**：
> “上万测点每秒 1 次就是每天 `8.64 亿行`、每月超过 `250 亿行`。直接写 MySQL InnoDB 会有四大死穴：**随机 B+ 树插入导致高频页分裂写放大、行式存储缺乏同构浮点压缩导致磁盘几周爆满、单测点大跨度时间聚合需跨海量离散页全表扫、以及 `DELETE` 过期历史数据直接锁表打挂 I/O**。
>
> 工业主流 TSDB 有两种经典解法：
> - 国内化工电力最常用的 **`TDengine`** 采用了 **‘一采集测点一张独立子表 + 同类型设备一张超级表（STable）’** 架构：单个位号（如 `TI-101`）的数据在物理磁盘块上严格按时间顺序连续追加，单点历史查询接近内存顺序读，且时间戳差分 + 浮点压缩能把空间压到 `1/15` 以下；跨设备统计时通过超级表的静态 `TAGS`（如车间号、釜号）并行聚合。
> - 而 **`TimescaleDB`** 基于 PostgreSQL 插件，通过 **`Hypertable`（超表）** 将大表按时间自动切分为独立的物理 `Chunk`，热块驻留内存快速写入，温冷块自动转为列式高倍压缩，过期数据直接毫秒级 `DROP Chunk` 物理删文件零锁表，还能和 PG 里的 MES 生产批次表直接做原生 SQL `JOIN`。”

</details>

<details>
<summary><b>🎯 真题 3（RAG 安全生死线）：在化工/钢铁操作规程检索中，如何从数据库层面保证已废止的旧版 SOP 100% 不会被召回？Pre-filtering 和 Post-filtering 在索引执行上有什么本质区别？</b></summary>

**【面试官考察意图】**：考察工业垂直 RAG 最核心的防生产事故意识与向量索引底层执行机制。

**【满分回答话术】**：
> “在化工和冶金现场，把已废止旧规程里的联锁阈值召回给工人属于重大安全红线，绝对不能靠 Prompt 叮嘱大模型‘忽略旧文档’，必须在向量数据库层强制执行 **Metadata Pre-filtering（前置硬过滤）**。
>
> 两者的底层差异在于：
> - **Post-filtering（后置过滤）** 是先在全量向量索引里盲搜 `Top-K`（比如 `K=5`），拿到结果后再按 `effective_status == 'active'` 过滤。如果某装置历年修订过 10 版规程、9 版已作废，Top-5 极可能全被措辞相近的旧版占满，过滤后直接变成 **`0` 条空结果**导致回答失败！
> - **Pre-filtering（前置/融合过滤）** 是数据库先利用倒排/位图索引算出满足 `effective_status == 'active' AND workshop == '一车间'` 的合法文档 Bitset 掩码，随后在 `HNSW` 图遍历或 `IVF` 分桶扫描阶段**只计算掩码为 `1` 的合法节点**，从而 100% 保证召回满额 `K` 条且条条都是现行有效标准。顺带一提，如果用 `pgvector` 做高过滤率 HNSW 查询，必须升到 **`0.8.0+` 并开启 `hnsw.iterative_scan`**，防止静态步数截断导致召回不足。”

</details>

<details>
<summary><b>🎯 真题 4（向量索引与位号混搜）：请对比 HNSW 和 IVF_FLAT 向量索引的优缺点；遇到 TI-101、XV-203A 或钢种 Q345R 这种工业编号检索串号时，数据库层怎么根治？</b></summary>

**【面试官考察意图】**：考察 ANN 索引内存/延迟权衡能力，以及解决工业专有符号漂移的实战经验。

**【满分回答话术】**：
> “首先对比索引：**`HNSW`** 是多层小世界导航图，查询极快（毫秒级）且高召回率，但每个节点要维护多层邻居边指针，内存开销大（约原始向量的 `1.5~2 倍`），适合内存充裕或百万级以内追求低延迟的场景；**`IVF_FLAT`** 通过 K-Means 先分桶（`nlist`）再局部探测（`nprobe`），几乎无额外图指针开销，配合 `SQ8` 标量量化可节省 `75%` 内存，适合大规模受限内存场景（如 `knowledge-llm` 的 `milvus.py` 默认即采用 `IVF_FLAT`）。
>
> 针对 `TI-101` 与 `TI-102`、`Q345R` 与 `Q235B` 检索串号问题，纯稠密向量必然失效，我们在数据库检索层做了三步根治：
> 1. **入库清洗与元数据提取**：切块时用工业位号正则将 `TI 101 / TI_101` 统一归一为 `TI-101` 写入数组标量字段，同时向 `BM25` 分词器注入工业位号与钢种保护词典防止被切碎；
> 2. **单库双路混合检索**：在同一张表同时建稠密向量索引与 `BM25` 稀疏倒排索引（如 Milvus 2.5 `SPARSE_FLOAT_VECTOR` 或 PG `pgvector + ParadeDB`）；
> 3. **位号感知动态权重路由**：摒弃写死的 `0.7 : 0.3` 固定权重，当 Query 中识别出位号/牌号实体时，自动将 `BM25` 词法权重拉升至 `0.65`（或结合 `RRF` 倒数秩融合 + 精确命中 Boost），最后经 `bge-reranker-v2-m3` 精排输出。”

</details>

<details>
<summary><b>🎯 真题 5（图数据库选型）：既然关系型数据库也能建外键做 JOIN，什么场景下非上知识图谱不可？如果客户现场只给一台低配边缘服务器，怎么低成本落地？</b></summary>

**【面试官考察意图】**：考察是否为了炫技盲目堆砌图数据库，以及 FDE 现场受限资源下的工程变通能力。

**【满分回答话术】**：
> “如果是固定 2 张表的确定性关联（比如拿炉次号查化验单），关系库外键 `JOIN` 最快最稳，完全没必要上图谱。**真正非上图谱不可的场景是‘跳数未知的多跳因果传导与全局影响面分析’**——例如公用工程冷却水失压后，顺着管网、换热器、反应釜、测点、SIS 联锁一路追查 `1~6` 跳内波及的所有切断阀和应急规程。关系库写 6 层动态 JOIN 或 `WITH RECURSIVE` 既难维护又慢，而图数据库靠免索引邻接做变长路径查询 `*1..6` 只需几毫秒。
>
> 在资源受限场景（比如 `2核4G` 或边缘工控机）下，绝不能硬塞吃掉 `1.5GB+` JVM 内存的 Neo4j 容器。因为单个工厂的设备、仪表与联锁核心节点通常只有几千到几万个，我采用了 **‘SQLite 持久化三元组表（`kg_nodes` / `kg_edges`）+ 进程内 `NetworkX MultiDiGraph` 内存计算’** 的双层架构，常驻内存不到 **`50 MB`**，多跳遍历延迟 `< 5 ms`，且当客户升级到集团级千万节点规模时，业务层只需将图查询适配器无缝切到 `Neo4j Cypher` 即可。”

</details>

<details>
<summary><b>🎯 真题 6（Text-to-SQL 安全防护）：车间主任想用自然语言查 MES 生产良率和能耗报表，让你落地 Text-to-SQL，你怎么防止大模型幻觉写出慢查询拖垮生产库，甚至误删数据？</b></summary>

**【面试官考察意图】**：考察企业级安全底线意识——这是区分玩具 Demo 与可上线工业软件的分水岭。

**【满分回答话术】**：
> “在工业环境落地 Text-to-SQL，我严格执行零信任的 **‘生产级三道防线’**，绝不只靠 Prompt 约束：
> 1. **第一道防线（数据库账号与资源硬隔离）**：绝不直连 MES 核心交易主库，而是连接只读备库/分析副本，专门创建 `ai_readonly_user` 只读角色，剥夺一切写权限，并在角色级配置 `statement_timeout = '3000ms'` 和 `default_transaction_read_only = on`，哪怕写出死循环笛卡尔积也会在 3 秒内被内核自动熔断；
> 2. **第二道防线（语义视图层屏蔽与注释增强）**：不把底层上百张命名晦涩、含敏感配方成本的原始物理表暴露给 LLM，而是预先封装好十几个干净的业务语义视图（如 `v_chem_workshop_kpi`），写齐字段级中文 `COMMENT` 与枚举值说明喂给模型，大幅提升一次生成准确率；
> 3. **第三道防线（`sqlglot` AST 抽象语法树静态拦截与改写）**：抛弃容易被绕过的字符串正则，用 `sqlglot` 将模型生成的 SQL 解析成语法树，拦截多语句注入、一切非 `SELECT` 节点、高危系统函数（如 `pg_sleep`、`pg_read_file`）及白名单外的表名，并在顶层自动校验/强制改写注入 `LIMIT 200`，防止大结果集打爆网关内存。”

</details>

<details>
<summary><b>🎯 真题 7（状态持久化与幂等防重）：LangGraph 的 Checkpointer 在数据库里是怎么存状态并支持人工审批（HITL）断点恢复的？如果审批通过后写 MES 工单超时重试，怎么保证不产生重复工单？</b></summary>

**【面试官考察意图】**：考察有状态智能体（Stateful Agent）与外部工业系统交互的数据一致性功底。

**【满分回答话术】**：
> “LangGraph 的 `AsyncPostgresSaver` / `AsyncSqliteSaver` 底层通过三张核心表实现状态时间机器：`checkpoints` 表按 `(thread_id, checkpoint_ns, checkpoint_id)` 记录每一步图节点执行后的快照版本链；`checkpoint_blobs` 用二进制存储各状态通道的实际载荷；`checkpoint_writes` 记录待提交写入及 `interrupt()` 抛出的挂起中断信号。当流程走到高危动作节点触发 `interrupt()` 时，当前上下文已完整落盘，完全释放内存与 HTTP 连接；哪怕隔天服务器重启后班长点击‘批准’，后端只需凭相同的 `thread_id` 调用 `Command(resume=...)`，引擎就会从最新快照原地唤醒继续执行（工程细节上需注意为 `psycopg_pool` 开启 `autocommit=True`）。
>
> 为防止审批恢复后调用下游或写库因网络抖动重试产生重复工单，我们在数据库层采用 **‘确定性业务幂等键 + 原子 Upsert’**：以 `SHA256(thread_id + alarm_id + target_tag)` 作为 `mes_work_orders` 表的 `UNIQUE` 唯一索引列 `idempotency_key`，写入语句使用 `INSERT ... ON CONFLICT (idempotency_key) DO NOTHING`（或空更新返回原 `order_id`），在并发点击入口再辅以 Redis `SET NX PX` 分布式互斥锁，实现 100% 幂等闭环。”

</details>

<details>
<summary><b>🎯 真题 8（弱网流式高可用）：化工厂巡检平板网络经常断断续续，Agent 生成一份带多工具调用的长诊断报告要 20 秒，数据库/缓存层怎么设计才能做到断网重连或刷新页面不丢字、且支持随时中止？</b></summary>

**【面试官考察意图】**：考察复杂生产网络环境下的流式系统韧性设计（直接把你精读 `knowledge-llm` 源码的精华亮出来！）。

**【满分回答话术】**：
> “核心原则是 **‘将 Agent 推理生命周期与脆弱的前端 HTTP 连接彻底解耦’**。参考成熟的企业级架构实践，我用 `Redis 7` 的 `ARQ + Stream + Pub/Sub` 组合拳解决：
> 1. **执行与连接解耦**：前端发起诊断后，API 网关在 PostgreSQL 创建 `agent_runs` 记录并向 `ARQ` 投递后台任务，立即返回 `run_id`；即使前端瞬间断网，后台 Worker 里的 LangGraph 依然不受影响地继续执行工具调用；
> 2. **批量流式缓冲与游标续传**：Worker 端通过一个 `100ms / 512字符` 的微批缓冲器（降低 90% Redis 网络 IOPS），将每个推理事件与 Token 帧通过 `XADD` 写入 `run:events:{run_id}` 这个 **Redis Stream**（挂载 2 小时 TTL）。前端 SSE 每次收到消息都记录最新的 Stream 序列号（如 `1733401200500-0`）；一旦进电梯或钢结构盲区断网重连，前端带上 `?after_seq=1733401200500-0`，网关执行 `XREAD` 直接从断点游标毫秒级补齐所有错过的帧；
> 3. **毫秒级双保险中止**：当用户点击停止按钮时，网关同时写入 `SET run:cancel:{run_id} 1` 持久化键并向 `run:cancel:ch` 频道 `PUBLISH` 广播，Worker 内的监听协程利用 `asyncio.wait(FIRST_COMPLETED)` 在 `200ms` 内立即取消大模型流并释放连接。”

</details>
