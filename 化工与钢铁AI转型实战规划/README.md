# 🏭 化工与钢铁双领域 AI 应用工程师 / Agent / FDE 转型实战总门户

> [!IMPORTANT]
> **核心转型战略一句话破局**：放弃与科班算法硕士内卷“手推底层算子与百卡炼丹”，以一台 **`2核4G` 云服务器** 为实战沙盒，凭 **「左脑确定性时序算力（`Pandas/Scikit-learn/PyTorch CPU`）+ 右脑工业知识图谱协同（`云端 DeepSeek/Qwen` + `混合 RAG` + `嵌入式 KG` + `LangGraph`）+ 前端降维护城河（`CopilotKit v2` + `AG-UI 1.0` 三栏受控工作台与 `HITL` 安全审批）」** 组合拳，在 3–6 个月业余时间内 100% 击穿化工与钢铁工业 AI 岗位全部 18 项核心要求！

![前端转工业AI与Agent五阶段通关路线图](./assets/03-roadmap-24weeks.png)

---

## 🎯 一、 为什么这是前端工程师切入工业 AI 的黄金超车道？

流程制造（精细化工、石油化工、钢铁冶金）正在经历从“传统自动化看板”向“高合规人机协同智能体（Industrial Agent）”的代际跃迁。相比互联网泛娱乐应用，工业现场有三条铁律恰好放大了前端全栈背景的独特壁垒：

| 转型核心维度 | 本套实战规划基准设定 | 相比纯后端 / 纯算法候选人的降维打击点 |
| :--- | :--- | :--- |
| **起点技术背景** | 熟悉 `TypeScript`、`React / Vue 3`、状态机管理、`ECharts` 可视化与异步流联调的在职前端工程师 | 天然精通事件流、类型契约与复杂交互，做出的工业三栏工作台直接秒杀简陋 `Gradio / Streamlit` 脚本 |
| **目标冲刺岗位** | **化工 / 钢铁领域 AI 应用工程师**（100% 对标招聘截图）、**企业级 Agent 全栈工程师**、**FDE（前线部署工程师）** | 同时具备“清洗时序数据 + 构建防幻觉规程图谱 + 独立交付高管可演示系统”的端到端驻场闭环力 |
| **核心硬件底座** | 一台平价 **`2核4G` 云服务器**（`2 vCPU / 4GB RAM / 40~60GB SSD / 无独立 GPU`） | 倒逼出极致克制的容器化限额与云边协同架构，面试现场敲一行 `docker stats`（常驻仅 `~1.1GB`）极具说服力 |
| **源码活教材** | 深度拆解并改造一手的 **`knowledge-llm`（基于 Yuxi-Know v0.6.0）** 企业级知识库源码 | 亲手补全其为私有化瘦身而阉割的「知识图谱」与「跨页联锁表分块器」，面试有真实源码演进故事可讲 |
| **双旗舰代表作** | 1 个先导热身（`LightYuxi-SOP`）+ **化工旗舰 `ChemGuard Copilot`** + **钢铁旗舰 `SteelTwin OpsAgent`** | `80%` 共享双脑底座跨行业复用，既守住化工 `SIS` 安全联锁底线，又打通钢铁缺陷改判与 `MES` 排产商业闭环 |

---

## 🗺️ 二、 视觉全景架构与五大核心专篇阅读地图

### 2.1 `2核4G` 云边协同全栈部署架构总览

整套体系的所有实验与最终线上作品集，均严格运行在同一套清晰的资源边界之内——**重算力（LLM 推理、稠密 Embedding、Cross-Encoder 重排）走高性价比云端 API 或客户内网 `vLLM`；高安全确定性数据清洗、轻量 CPU 时序预测、嵌入式图谱与 `CopilotKit` 工作台稳驻本地容器**：

![2核4G云服务器AI协同部署全景架构](./assets/01-2c4g-architecture.png)

### 2.2 全专栏五步通关阅读与实战推进拓扑

```mermaid
flowchart LR
    Doc01["01 算力摸底与选型 (吃透 2核4G 3.5GB 净内存账本与 Docker 基建)"]
    Doc02["02 知识库与图谱手术 (拆解 knowledge-llm 源码并重燃轻量工业 KG)"]
    Doc03["03 前端转 Agent 外挂 (掌握 CopilotKit v2 + AG-UI + GenUI + HITL)"]
    Doc04["04 保姆级逐周打卡表 (精确到每天2小时任务、实操命令与 JD 映射)"]
    Doc05["05 化工钢铁双产品全案 (工业黑话词典 + 双旗舰落地 + 60到95分打磨)"]

    Doc01 --> Doc02 --> Doc03 --> Doc04 --> Doc05
```

### 2.3 核心专篇与按周区间分册导航表（点击直达）

| 专篇序号 | 中文专篇链接（精准相对路径） | 核心解决的痛点问题 | 你将收获的硬核工程产出 | 建议阅读时机 |
| :---: | :--- | :--- | :--- | :---: |
| **分周区间** | [`按周区间学习计划/README.md`](./按周区间学习计划/README.md) | 单篇长文太厚不好按阶段推进？怎么把每周任务和同步学的数据库绑定起来？ | **6 大独立周区间分册**（`第1–2周`、`第3–5周`、`第6–9周`、`第10–13周`、`第14–16周`、`第17–24周`），每册对应独立闭环产出与数据库任务 | **每周打卡首推入口** |
| **第 01 篇** | [`01-2核4G云服务器AI实战边界与工具选型指南.md`](./01-2核4G云服务器AI实战边界与工具选型指南.md) | 新买的 `2核4G` 服务器怎么配才不卡死？`WeKnora`、`FastGPT`、`Dify`、`knowledge-llm`、`n8n` 到底谁能跑、谁必崩？ | 首日初始化安全脚本（`4GB Swap` + 日志限额）、主流开源工具真实内存横评账本、三阶段榨干 `2核4G` 的 `docker-compose.yml` 模板 | **第 1 天必读** |
| **第 02 篇** | [`02-工业知识库与知识图谱深度解析：从knowledge-llm源码到化工钢铁实战.md`](./02-工业知识库与知识图谱深度解析：从knowledge-llm源码到化工钢铁实战.md) | 企业知识库源码长什么样？工业 PDF 跨页联锁表断头、位号 `TI-101` 串号、废止旧规程误引怎么根治？图谱怎么在 `50MB` 内存跑起来？ | `knowledge-llm`（Yuxi-Know）源码级拆解、专属 `industrial_sop.py` 分块器、工业 8 实体 9 关系本体、`NetworkX/LightRAG + @antv/g6` 因果图谱重燃方案 | **第 1–9 周常备** |
| **第 03 篇** | [`03-CopilotKit与AG-UI前端转Agent核心实战手册.md`](./03-CopilotKit与AG-UI前端转Agent核心实战手册.md) | 前端工程师如何用最擅长的 `React/Vue + TS + Zod` 碾压简陋聊天框？高频传感器毫秒波形怎么跟大模型流式状态共存不掉帧？ | `CopilotKit v2 + AG-UI 1.0` 三层架构拆解、五大核心原语前后端配对代码范式、**工控高频数据面与认知控制面物理隔离架构** | **第 10–13 周精读** |
| **第 04 篇** | [`04-3至6个月超详细逐周学习路线图（精确到天与实操命令）.md`](./04-3至6个月超详细逐周学习路线图（精确到天与实操命令）.md) | 在职每天晚上只有 2 小时、周末 6~8 小时，先学啥后学啥？18 条化工 JD 要求怎么逐周对齐不漏项？ | 18 条真实 JD `100%` 映射矩阵、前端转 AI 概念秒懂表、**第 1 周至第 16 周独立成节的每日任务表 + 终端命令 + DoD 验收门禁**（单册全集版） | **单册检索全集** |
| **第 05 篇** | [`05-化工与钢铁双领域Agent实战产品全案与打磨手册.md`](./05-化工与钢铁双领域Agent实战产品全案与打磨手册.md) | 不懂化工“飞温/HAZOP/SIS”和钢铁“悬料/漏钢/改判”怎么办？做什么项目能写进简历？怎么从 60 分玩具打磨成 95 分 Offer 收割机？ | **化工+钢铁现场黑话图文词典**、`LightYuxi-SOP` + `ChemGuard` + `SteelTwin` 全案架构与公开数据集指南、**60 条黄金集四轮提分表**、**3 套 STAR 简历模板** | **面试前与项目期圣经** |
| **第 06 篇** | [`06-工业AI与Agent五大数据库全景学习路线.md`](./06-工业AI与Agent五大数据库全景学习路线.md) | 前端转 AI 要学哪些数据库？关系库、向量库、工业时序库（`TDengine`/`DuckDB`）、图数据库（`Cypher`）、`Redis Stream` 怎么选、怎么学？ | **五大异构数据库按周区间学习路线**、SQL 窗口函数与安全 `Text-to-SQL` 三道防线、向量前置硬过滤原理、`2核4G` `<280MB` 数据库混部方案与面试 8 大真题 | **嵌入第 1–13 周同步学** |

> [!NOTE]
> **与仓库早期目录的定位说明**：本文件夹（`化工与钢铁AI转型实战规划/`）为全中文、图文并茂、深度融合 `knowledge-llm` 一手源码情报与化工/钢铁双领域落地的最新旗舰规划专栏；仓库中原有的早期探索目录（如 `../agent/` 等）保持原样归档留存，互不干扰。

---

## 🚦 三、 `2核4G` 云服务器硬件预算「红绿灯」速查卡

在 `2核4G`（物理内存 `4,096 MB`，扣除 Linux 内核、`systemd` 与 `dockerd` 固有开销 `~500–650 MB` 后，**应用层安全净预算为 `~3,400–3,550 MB`**）上动手前，请先对照这张防踩坑红绿灯卡：

| 信号灯 | 组件或 AI 任务类型 | 预估内存占用 | 工程决策与架构执行铁律 |
| :---: | :--- | :---: | :--- |
| 🟢 **绿灯**<br>*主战底座放心跑* | • `Nginx / Caddy` 静态托管与反代 (`proxy_buffering off`)<br>• `FastAPI` 单 Worker + `LangGraph` + `AsyncSqliteSaver`<br>• 嵌入式存储：`sqlite-vec` / `ChromaDB` + `SQLite FTS5` + `NetworkX / LightRAG`<br>• 左脑轻量算力：`Pandas` + `Scikit-learn` + **`PyTorch CPU` 版轻量 `LSTM` / `LightGBM`**<br>• 云端 API 调用：`DeepSeek-V3/R1`、`Qwen-Plus`、硅基流动 `bge-m3` & `bge-reranker` | 全栈合计常驻<br>**`~780–1,150 MB`** | ✅ **强烈推荐（主生产栈）**：整机始终留有 **`> 2.2 GB`** 充裕空闲内存，连续 24 小时回放传感器波形与并发诊断稳如泰山，零 OOM 风险！ |
| 🟡 **黄灯**<br>*严格限额按需开* | • `n8n` 自动化工作流容器（早晚班定时巡检与飞书简报推送）<br>• `CopilotRuntime` 独立 Node.js 转发层（Express/Hono）<br>• `Docling / RapidOCR (ONNX)` 单并发小批量 PDF 增量解析 | 单组件<br>**`150–512 MB`** | ⚠️ **受控启用**：必须加上 Docker `mem_limit`（如 `n8n` 锁死 `512M` 并设 `--max-old-space-size=384`）；百页级重型扫描件 PDF 建议在本地 Mac 解析好再上传索引。 |
| 🔴 **红灯**<br>*同机严禁触碰* | • 本地通过 `Ollama / vLLM` 硬跑 `7B / 8B` 大语言模型<br>• 默认安装 `pip install torch`（误拉取数 GB 的 `CUDA` 依赖包）<br>• 同机启动独立 `Neo4j`（JVM 起步 `1.5GB+`）、`Milvus Standalone + MinIO` 全家桶、全栈 `WeKnora` 或 `Dify`（9+ 容器） | 单套即达<br>**`3.5–12 GB+`** | ⛔ **一票否决**：在 `2核4G` 上启动即触发 Linux 内核 `OOM Killer` 甚至导致 SSH 假死失联！重型图库与本地大模型仅限在企业 `4C16G+` GPU 内网节点部署。 |

---

## 📅 四、 3 / 4 / 6 个月三档在职转型里程碑总表

你可以根据自己的求职紧迫度与每周业余可投入时长，自由选择 **12 周极速档**、**16 周标准冲刺档（推荐默认主轴）** 或 **24 周稳健深耕档**。五个阶段的交付产物环环相扣，绝无废动作：

| 阶段编号与核心战役 | 3个月极速版<br>*(20–24h/周)* | 4个月标准版<br>*(15–18h/周)* | 6个月稳健版<br>*(10–12h/周)* | 本阶段核心里程碑产出物 | 不可妥协的通关门禁（DoD） |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **`阶段一`：现代 Python、异步网关与 2C4G 基建** | 第 1 周 | **第 1–2 周** | 第 1–4 周 | 1. 2核4G 服务器安全底座（Swap/Docker/监控）<br>2. 首个 `FastAPI + Pydantic v2 + SSE` 工业告警结构化提取网关 | `docker stats` 底噪 `< 650MB`；压测异步接口零事件循环阻塞；吃透 `knowledge-llm` 配置层结构。 |
| **`阶段二`：化工/钢铁时序清洗与确定性左脑 ML** | 第 2–3 周 | **第 3–5 周** | 第 5–8 周 | 1. `TEP` 化工 52 变量与钢铁负荷/缺陷清洗管道<br>2. `IsolationForest` + `torch-cpu LSTM` 温升预警器 + `LightGBM` 7 类钢板缺陷归因 API | 严守时间序切分无未来数据穿越；TEP 故障检出 Recall `>= 90%`，CPU 单次推理耗时 `< 50ms`。 |
| **`阶段三`：工业混合 RAG 与轻量因果知识图谱** | 第 4–6 周 | **第 6–9 周** | 第 9–12 周 | **先导作品上线：`LightYuxi-SOP`**（跨页联锁表缝合 + 位号词典 `BM25/向量/Rerank` + `NetworkX/@antv/g6` 因果图谱） | 相似位号 `TI-101/TI-102` 零串号；标注 `deprecated` 的旧规程召回泄露率 **`0%`**；图谱 3 跳 `< 15ms`。 |
| **`阶段四`：LangGraph 编排、MCP 与 CopilotKit 工作台** | 第 7–9 周 | **第 10–13 周** | 第 13–18 周 | 1. `FastMCP` 工业标准工具服务 + `n8n` 交接班工作流<br>2. 三栏暗黑工业工作台（`ECharts` 高频波形隔离 + `PDF BBox` 高亮 + 可编辑 `HITL` 审批） | 首帧感知延迟 `< 200ms`；高频波形同屏帧率稳定 `60 FPS`；重复 `Idempotency-Key` 零重复建单。 |
| **`阶段五`：双旗舰合成、60条黄金集 Eval 与斩 Offer** | 第 10–12 周 | **第 14–16 周** | 第 19–24 周 | **两大王牌竣工：`ChemGuard Copilot`（化工）+ `SteelTwin OpsAgent`（钢铁）** + 60条黄金集四轮提分表 + `Langfuse` 看板 + 3分钟演示视频 | `2核4G` 全栈常驻 `< 1.2GB` 稳定运行；`Recall@5 > 91%`；熟背 3 套 `STAR` 简历与 180 秒现场演示脚本。 |

---

## ⚡ 五、 今晚就能在 `2核4G` 服务器和浏览器里迈出的「前 3 步行动指南」

种一棵树最好的时间是十年前，其次就是**今晚下班后的这 60 分钟**！不要陷入“先把书看完再动手”的完美主义陷阱，今晚直接按顺序做完下面 3 件小事，立刻建立真实正反馈：

### 🚀 第 1 步（今晚前 15 分钟）：登录 `2核4G` 云服务器，筑牢防死机安全气囊

打开你的 Mac 终端 SSH 连上新服务器，一键核验内存底噪并挂好 `4GB Swap` 应急缓冲（防止后续编译或突发流量导致机器卡死，详见 [`第 01 篇`](./01-2核4G云服务器AI实战边界与工具选型指南.md)）：

```bash
# 1. 查看当前物理内存与内核底噪（确认 Available 在 3.3GB 以上）
free -h && uname -a

# 2. 若 Swap 为 0，30 秒创建 4GB Swap 并调低 swappiness=10（平时尽量不用磁盘交换，仅防突发 OOM）
sudo fallocate -l 4G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
sudo sysctl vm.swappiness=10 && echo 'vm.swappiness=10' | sudo tee -a /etc/sysctl.conf

# 3. 再次体检确认 Swap 挂载成功！
free -m
```

### 🧪 第 2 步（今晚第 16–40 分钟）：用 `uv` 跑通你的第一个工业告警结构化解析接口

在 Mac 本地或云服务器上安装极速现代 Python 包管理器 `uv`（体验媲美前端 `pnpm` 的丝滑速度！），用 25 行代码把一条杂乱的化工厂报警文本变成强类型 JSON：

```bash
# 1. 一键安装 uv 并初始化你的工业 Agent 实战主仓库
curl -LsSf https://astral.sh/uv/install.sh | sh
uv init indus-twin-agents --python 3.12 && cd indus-twin-agents
uv add fastapi uvicorn openai pydantic
```

<details>
<summary>📄 点击复制 <code>hello_chemguard.py</code>，填入你的 DeepSeek / Qwen API Key 立即运行！</summary>

```python
import os
from openai import OpenAI
from pydantic import BaseModel, Field

class IndustrialAlarmTicket(BaseModel):
    equipment_id: str = Field(description="标准设备编号，如 R-101 或 BF-02")
    sensor_tag: str = Field(description="触发告警的标准仪表位号，如 TI-101")
    risk_level: str = Field(description="风险等级: H_WARNING 或 HH_INTERLOCK_CRITICAL")
    suspected_cause: str = Field(description="结合工艺逻辑推断的首要排查点")

client = OpenAI(
    api_key=os.environ.get("LLM_API_KEY", "sk-替换为你申请的DeepSeek或硅基流动Key"),
    base_url=os.environ.get("LLM_BASE_URL", "https://api.deepseek.com"),
)

resp = client.chat.completions.create(
    model="deepseek-chat",
    response_format={"type": "json_object"},
    messages=[
        {"role": "system", "content": f"你是化工安全诊断助手，严格按以下 JSON Schema 输出：{IndustrialAlarmTicket.model_json_schema()}"},
        {"role": "user", "content": "紧急报告！一号聚合反应釜 R-101 釜内温度计 TI-101 升至 179℃，冷却水调节阀 TV-101 开度已给到 95% 但温度还在以每分钟 1.5℃ 上涨！"},
    ],
)
ticket = IndustrialAlarmTicket.model_validate_json(resp.choices[0].message.content)
print("✅ 恭喜跑通首个强类型工业告警解析：", ticket.model_dump_json(indent=2))
```

</details>

### 📖 第 3 步（今晚最后 20 分钟）：在浏览器建立你的学习双书签，明天正式开启第 1 周打卡！

1. 在浏览器收藏夹新建 `【工业 AI 冲刺】` 文件夹，依次点开阅读 [`05 篇第一章：化工与钢铁现场黑话速成词典`](./05-化工与钢铁双领域Agent实战产品全案与打磨手册.md)（15 分钟彻底扫清专业名词障碍）；
2. 打开 [`04 篇：3至6个月超详细逐周学习路线图`](./04-3至6个月超详细逐周学习路线图（精确到天与实操命令）.md)，找到 **「第 1 周 · 周一晚任务」**，打下你的第一个复选框 `[x]`！

---

> [!TIP]
> **致正在跨界突围的你**：工业 AI 最难跨越的从来不是几行 `PyTorch` 或 `LangGraph` API，而是把**枯燥的传感器曲线、厚重的安全规程与严谨的人机责任边界**揉合成一线班组长真正敢用、爱用的工程产品。身为前端工程师，你天生就站在距离用户最近的地方——按着这 5 本手册稳扎稳打推进，16 周后我们顶峰相见！
