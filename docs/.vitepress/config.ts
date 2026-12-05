import { defineConfig } from 'vitepress'

export default defineConfig({
  // 站点配置
  title: '前端知识库',
  description: '系统化的前端、团队协作与 AI 技术文档',
  lang: 'zh-CN',
  appearance: { initialValue: 'light' as any },
  ignoreDeadLinks: true,
  // GitHub Pages 部署时需要设置 base
  // 如果你的仓库名是 my-blog-knowledge，则 base 为 /my-blog-knowledge/
  // 如果使用自定义域名，设置为 /
  base: '/my-blog-knowledge/',

  // 主题配置
  themeConfig: {
    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '化工与钢铁AI转型', items: [{ text: '转型全书总览', link: '/化工与钢铁AI转型实战规划/' }, { text: '按周区间学习计划（W1–W24）', link: '/化工与钢铁AI转型实战规划/按周区间学习计划/' }, { text: '五大数据库学习路线', link: '/化工与钢铁AI转型实战规划/技术底座与架构专册/04_工业AI与Agent五大数据库学习路线' }, { text: '交互式打卡与2核4G模拟站', link: '/industrial-ai-board/', target: '_blank', rel: 'noopener' }] },
      { text: '江苏省考备考', items: [{ text: '备考总览与申论全书', link: '/江苏省考备考/' }, { text: '政治理论200题刷题站', link: '/zhengzhi-2027/', target: '_blank', rel: 'noopener' }, { text: '数量与判断真题精讲站', link: '/xingce-2027/', target: '_blank', rel: 'noopener' }] },
      { text: '开发资源', link: '/#dev-resources' },
      { text: '前端技术', items: [{ text: 'JavaScript', link: '/javascript/' }, { text: 'React', link: '/react/' }, { text: 'Vue', link: '/vue/' }] },
      { text: '工程与性能', items: [{ text: '工程化', link: '/engineering/' }, { text: '性能优化', link: '/performance/' }] },
      { text: '团队协作', link: '/teamwork/' },
      { text: 'AI技术', link: '/ai/' },
      { text: 'Python', link: '/python/' },
      { text: '开发环境', items: [{ text: '环境安装', link: '/environment/' }, { text: '实操指南', link: '/实操指南/' }, { text: 'Mac', link: '/mac/' }] },
      { text: '旅游规划', items: [{ text: '威海行程书', link: '/weihai-trip-2026/', target: '_blank', rel: 'noopener' }] }
    ],

    // 侧边栏（由 generate-sidebar.js 自动生成，请勿手动修改）
    sidebar: {
      "/化工与钢铁AI转型实战规划/": [
            {
                  "text": "化工与钢铁AI转型",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/化工与钢铁AI转型实战规划/"
                        },
                        {
                              "text": "按周区间学习计划（W1–W24）",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/"
                                    },
                                    {
                                          "text": "01｜第 1–2 周：Python工程化、异步网关与2核4G基建",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/01_第01至02周_Python工程化与2核4G流式网关"
                                    },
                                    {
                                          "text": "02｜第 3–5 周：化工钢铁DCS时序清洗与预测建模",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/02_第03至05周_化工钢铁时序数据清洗与预测建模"
                                    },
                                    {
                                          "text": "03｜第 6–9 周：工业复杂文档RAG与知识图谱复活",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/03_第06至09周_工业复杂文档RAG与知识图谱复活"
                                    },
                                    {
                                          "text": "04｜第 10–13 周：LangGraph编排、MCP与CopilotKit工作台",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/04_第10至13周_LangGraph编排与CopilotKit前端工作台"
                                    },
                                    {
                                          "text": "05｜第 14–16 周：化工钢铁双旗舰上线、评测与求职冲刺",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/05_第14至16周_双旗舰产品上线评测与求职冲刺"
                                    },
                                    {
                                          "text": "06｜第 17–24 周：6个月稳健版周区间拆解与高阶深化",
                                          "link": "/化工与钢铁AI转型实战规划/按周区间学习计划/06_第17至24周_6个月稳健版拆分与高阶多智能体深化"
                                    }
                              ]
                        },
                        {
                              "text": "技术底座与数据库专册",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "01｜2核4G云服务器AI边界与WeKnora/FastGPT选型指南",
                                          "link": "/化工与钢铁AI转型实战规划/技术底座与架构专册/01_2核4G云服务器AI实战边界与工具选型指南"
                                    },
                                    {
                                          "text": "02｜工业知识库与知识图谱：从knowledge-llm源码到实战",
                                          "link": "/化工与钢铁AI转型实战规划/技术底座与架构专册/02_工业知识库与知识图谱深度解析_从knowledge-llm到实战"
                                    },
                                    {
                                          "text": "03｜CopilotKit与AG-UI前端转Agent核心实战手册",
                                          "link": "/化工与钢铁AI转型实战规划/技术底座与架构专册/03_CopilotKit与AG-UI前端转Agent核心实战手册"
                                    },
                                    {
                                          "text": "04｜工业AI与Agent必学「五大数据库体系」学习路线",
                                          "link": "/化工与钢铁AI转型实战规划/技术底座与架构专册/04_工业AI与Agent五大数据库学习路线"
                                    }
                              ]
                        },
                        {
                              "text": "化工与钢铁实战产品全案",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "01｜化工(ChemGuard)与钢铁(SteelTwin)双领域Agent产品全案与打磨手册",
                                          "link": "/化工与钢铁AI转型实战规划/实战产品与打磨专册/01_化工与钢铁双领域Agent实战产品全案与打磨手册"
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/江苏省考备考/": [
            {
                  "text": "江苏省考备考",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/江苏省考备考/"
                        },
                        {
                              "text": "申论（A类冲刺八册）",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "00｜2027江苏省考A类申论冲刺总目录与考前8天作战图",
                                          "link": "/江苏省考备考/申论/00_2027江苏省考A类申论冲刺总目录与考前8天作战图"
                                    },
                                    {
                                          "text": "01｜江苏省考A类2020—2026真题汇总、造题规律与Kiwi技法全解",
                                          "link": "/江苏省考备考/申论/01_江苏省考A类2020-2026真题汇总与命题规律及Kiwi技法全解"
                                    },
                                    {
                                          "text": "02｜江苏省考A类2020—2023真题（16题）Kiwi体系逐题精析与参考答案",
                                          "link": "/江苏省考备考/申论/02_江苏省考A类2020-2023真题Kiwi体系逐题精析与参考答案"
                                    },
                                    {
                                          "text": "03｜江苏省考A类2024—2026真题（12题）Kiwi体系逐题精析与参考答案",
                                          "link": "/江苏省考备考/申论/03_江苏省考A类2024-2026真题Kiwi体系逐题精析与参考答案"
                                    },
                                    {
                                          "text": "04｜近五年真题常见对策梳理与六维实战对策武器库",
                                          "link": "/江苏省考备考/申论/04_近五年真题常见对策梳理与六维实战对策武器库"
                                    },
                                    {
                                          "text": "05｜2027江苏省考A类（12月6日）全题型精准预测与六大热点范文全集",
                                          "link": "/江苏省考备考/申论/05_2027江苏省考A类全题型精准预测与六大热点范文全集"
                                    },
                                    {
                                          "text": "06｜申论大作文高分百宝箱：常用金句、万能分论点与首尾框架",
                                          "link": "/江苏省考备考/申论/06_申论大作文高分百宝箱_金句论点与开头结尾框架"
                                    },
                                    {
                                          "text": "07｜江苏省考A类十年公文演进与2027高概率公文押题专册",
                                          "link": "/江苏省考备考/申论/07_江苏省考A类十年公文演进与2027高概率公文押题专册"
                                    }
                              ]
                        },
                        {
                              "text": "数量与判断冲刺",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "01｜江苏省考A类2020—2026真题命题规律与12月6日精准预测",
                                          "link": "/江苏省考备考/数量与判断冲刺/01_江苏省考A类2020-2026真题命题规律与12月6日精准预测"
                                    },
                                    {
                                          "text": "02｜数量关系高性价比必考题型攻略与真题秒杀精讲",
                                          "link": "/江苏省考备考/数量与判断冲刺/02_数量关系高性价比必考题型攻略与真题秒杀精讲"
                                    },
                                    {
                                          "text": "03｜判断推理形式论证与图形推理必考攻略及真题精讲",
                                          "link": "/江苏省考备考/数量与判断冲刺/03_判断推理形式论证与图形推理必考攻略及真题精讲"
                                    }
                              ]
                        },
                        {
                              "text": "判断推理",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "逻辑判断",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "判断推理 · 逻辑判断复习笔记（花生 + 小P）",
                                                      "link": "/江苏省考备考/判断推理/逻辑判断/逻辑判断复习笔记"
                                                }
                                          ]
                                    }
                              ]
                        },
                        {
                              "text": "资料分析",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "02-数据处理与运算分析",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第二节 数据处理与运算分析",
                                                      "link": "/江苏省考备考/资料分析/02-数据处理与运算分析/数据处理与运算分析"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "03-放缩运算",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第三节 放缩运算（加、减、除、乘）",
                                                      "link": "/江苏省考备考/资料分析/03-放缩运算/放缩运算"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "04-快速估算",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第四节 快速估算（化除为乘 & 份数思想）",
                                                      "link": "/江苏省考备考/资料分析/04-快速估算/快速估算"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "05-增速的累积与拆分",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第五节 增速的累积与拆分",
                                                      "link": "/江苏省考备考/资料分析/05-增速的累积与拆分/增速的累积与拆分"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "06-拉平增长率",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第六节 拉平增长率（含第四课：平均数增长率）",
                                                      "link": "/江苏省考备考/资料分析/06-拉平增长率/拉平增长率"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "07-分式混合",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第七节 分式混合",
                                                      "link": "/江苏省考备考/资料分析/07-分式混合/分式混合"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "08-分式比较大小",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第八课 · 分式比较大小 —— 学习笔记",
                                                      "link": "/江苏省考备考/资料分析/08-分式比较大小/分式比较大小-学习笔记"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "09-比重特殊问题",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "资料分析 · 第九课 比重特殊问题",
                                                      "link": "/江苏省考备考/资料分析/09-比重特殊问题/比重特殊问题-学习笔记"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "10-年均变化问题",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第十节 年均变化问题（年均增量 & 年均增长率）",
                                                      "link": "/江苏省考备考/资料分析/10-年均变化问题/年均变化问题"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "11-增长贡献率与拉动增长率",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第十一节 增长贡献率与拉动增长率",
                                                      "link": "/江苏省考备考/资料分析/11-增长贡献率与拉动增长率/增长贡献率与拉动增长率"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "12-容斥问题",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "第十二课 · 容斥问题",
                                                      "link": "/江苏省考备考/资料分析/12-容斥问题/容斥问题-课程笔记"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "13-假设代入",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "13 假设代入",
                                                      "link": "/江苏省考备考/资料分析/13-假设代入/假设代入-课程笔记"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "14-易错点总结",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "14 易错点总结（常见\"坑位\"）",
                                                      "link": "/江苏省考备考/资料分析/14-易错点总结/易错点总结-课程笔记"
                                                }
                                          ]
                                    },
                                    {
                                          "text": "总笔记",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "资料分析总笔记（小P理论体系·完整版）",
                                                      "link": "/江苏省考备考/资料分析/总笔记/资料分析总笔记"
                                                }
                                          ]
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/javascript/": [
            {
                  "text": "JavaScript",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/javascript/"
                        },
                        {
                              "text": "JavaScript Event Loop 事件循环机制",
                              "link": "/javascript/event-loop"
                        }
                  ]
            }
      ],
      "/react/": [
            {
                  "text": "React",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/react/"
                        },
                        {
                              "text": "React Hooks 性能优化指南",
                              "link": "/react/react-hooks-"
                        }
                  ]
            }
      ],
      "/vue/": [
            {
                  "text": "Vue",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/vue/"
                        },
                        {
                              "text": "Vue3 Composition API 深入解析",
                              "link": "/vue/vue3-composition-api-"
                        }
                  ]
            }
      ],
      "/engineering/": [
            {
                  "text": "工程化",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/engineering/"
                        }
                  ]
            }
      ],
      "/performance/": [
            {
                  "text": "性能优化",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/performance/"
                        },
                        {
                              "text": "Core Web Vitals 实战：从指标理解到前端性能优化闭环",
                              "link": "/performance/core-web-vitals-practice"
                        }
                  ]
            }
      ],
      "/teamwork/": [
            {
                  "text": "团队协作",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/teamwork/"
                        },
                        {
                              "text": "Git",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/teamwork/git/"
                                    },
                                    {
                                          "text": "Git 用户名与邮箱配置指南",
                                          "link": "/teamwork/git/git-用户名与邮箱配置"
                                    },
                                    {
                                          "text": "Mac 下 Git / Gitee 配置说明（guidemanageweb）",
                                          "link": "/teamwork/git/本地gitee配置手册"
                                    },
                                    {
                                          "text": "Mac 上公司内网 Git 与项目开发环境准备指南",
                                          "link": "/teamwork/git/公司环境git配置手册"
                                    },
                                    {
                                          "text": "Git 使用规范与最佳实践 v2.0（团队知识库）",
                                          "link": "/teamwork/git/git-v2-0"
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/ai/": [
            {
                  "text": "AI技术",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/ai/"
                        },
                        {
                              "text": "Skills 收集",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/ai/skills/"
                                    },
                                    {
                                          "text": "AI Coding Skills 体系设计：从 Prompt、上下文到可复用工作流",
                                          "link": "/ai/skills/ai-coding-skills-system-design"
                                    }
                              ]
                        },
                        {
                              "text": "实用 AI 工具",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/ai/tools/"
                                    },
                                    {
                                          "text": "WeKnora 阿里云 ECS + 通义千问部署全流程指南",
                                          "link": "/ai/tools/weknora-aliyun-ecs-qwen-deploy-guide"
                                    },
                                    {
                                          "text": "WeKnora 免费云服务器部署完整指南（Oracle Cloud）",
                                          "link": "/ai/tools/weknora-oracle-cloud-deploy-guide"
                                    },
                                    {
                                          "text": "Claude Code 完整操作指南（macOS 版）",
                                          "link": "/ai/tools/claude-code-complete-guide-macos"
                                    }
                              ]
                        },
                        {
                              "text": "AI 技术应用",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/ai/applications/"
                                    },
                                    {
                                          "text": "工业互联网 / ERP Agent 工作台产品规划（生成式 UI 实践）",
                                          "link": "/ai/applications/industrial-erp-agent-workbench-plan"
                                    },
                                    {
                                          "text": "生产级 Agent 平台架构全景（FastAPI + LangGraph 实战解析）",
                                          "link": "/ai/applications/nexbot-architecture-guide"
                                    },
                                    {
                                          "text": "PPT Agent 设计思路解析：从需求调研到 SVG 全自动生成",
                                          "link": "/ai/applications/ppt-agent-design-guide"
                                    }
                              ]
                        },
                        {
                              "text": "AI 应用工程师学习路线",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/ai/learning-roadmap/"
                                    },
                                    {
                                          "text": "Agent 框架补充篇：Coze / Semantic Kernel / MCP / Multi-Agent",
                                          "link": "/ai/learning-roadmap/agent-frameworks-supplement"
                                    },
                                    {
                                          "text": "RAG 知识库搭建专项指南",
                                          "link": "/ai/learning-roadmap/rag-knowledge-base-guide"
                                    },
                                    {
                                          "text": "Agent 框架专项学习指南",
                                          "link": "/ai/learning-roadmap/agent-frameworks-guide"
                                    },
                                    {
                                          "text": "AI 应用工程师三个月面试通关学习指南",
                                          "link": "/ai/learning-roadmap/ai-engineer-3month-guide"
                                    },
                                    {
                                          "text": "AI 面试题分类整理与答案详解（13 家公司真题）",
                                          "link": "/ai/learning-roadmap/ai-interview-qa-guide"
                                    },
                                    {
                                          "text": "01 岗位技能与要求拆解",
                                          "link": "/ai/learning-roadmap/01-岗位技能与要求拆解"
                                    },
                                    {
                                          "text": "02 从零准备周期评估",
                                          "link": "/ai/learning-roadmap/02-从零准备周期评估"
                                    },
                                    {
                                          "text": "03 36周学习路线",
                                          "link": "/ai/learning-roadmap/03-36周学习路线"
                                    },
                                    {
                                          "text": "04 核心技能学习手册",
                                          "link": "/ai/learning-roadmap/04-核心技能学习手册"
                                    },
                                    {
                                          "text": "05 项目实战路线",
                                          "link": "/ai/learning-roadmap/05-项目实战路线"
                                    },
                                    {
                                          "text": "06 学习资源与官方文档",
                                          "link": "/ai/learning-roadmap/06-学习资源与官方文档"
                                    },
                                    {
                                          "text": "07 面试与简历准备",
                                          "link": "/ai/learning-roadmap/07-面试与简历准备"
                                    },
                                    {
                                          "text": "08 每周检查清单",
                                          "link": "/ai/learning-roadmap/08-每周检查清单"
                                    },
                                    {
                                          "text": "09 36周逐周详细执行计划",
                                          "link": "/ai/learning-roadmap/09-36周逐周详细执行计划"
                                    },
                                    {
                                          "text": "每周学习计划",
                                          "collapsed": false,
                                          "items": [
                                                {
                                                      "text": "概览",
                                                      "link": "/ai/learning-roadmap/weekly/"
                                                },
                                                {
                                                      "text": "0608-0614 学习计划：环境搭建与 Python 基础",
                                                      "link": "/ai/learning-roadmap/weekly/0608-0614学习计划"
                                                }
                                          ]
                                    }
                              ]
                        },
                        {
                              "text": "Skills-mcp",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/ai/skills-mcp/"
                                    },
                                    {
                                          "text": "WorkBuddy（CodeBuddy）公开市场 Skills 完整清单解析",
                                          "link": "/ai/skills-mcp/workbuddy-skills-catalog"
                                    },
                                    {
                                          "text": "AI Agent 扩展能力（Skill / MCP）精选合集",
                                          "link": "/ai/skills-mcp/skills-mcp-collection"
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/python/": [
            {
                  "text": "Python",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/python/"
                        },
                        {
                              "text": "爬虫指南",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/python/scraping-guide/"
                                    },
                                    {
                                          "text": "抓取任意在线文档站点并打包成 AI Skill 的完整指南",
                                          "link": "/python/scraping-guide/scraping-complete-guide"
                                    }
                              ]
                        },
                        {
                              "text": "Scripts",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "图片缩放与压缩脚本说明",
                                          "link": "/python/scripts/process_image"
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/environment/": [
            {
                  "text": "环境安装",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/environment/"
                        },
                        {
                              "text": "本地环境与 Docker 选择指南",
                              "link": "/environment/本地环境与Docker选择指南"
                        },
                        {
                              "text": "Docker 部署操作文档",
                              "link": "/environment/Docker部署操作文档"
                        },
                        {
                              "text": "安装环境",
                              "link": "/environment/安装环境"
                        },
                        {
                              "text": "AI开发规则整合",
                              "link": "/environment/AI开发规则整合"
                        },
                        {
                              "text": "01-快速入门",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "访问系统",
                                          "link": "/environment/01-快速入门/访问系统"
                                    },
                                    {
                                          "text": "开发环境启动",
                                          "link": "/environment/01-快速入门/开发环境启动"
                                    },
                                    {
                                          "text": "准备环境",
                                          "link": "/environment/01-快速入门/准备环境"
                                    },
                                    {
                                          "text": "jar包模式启动",
                                          "link": "/environment/01-快速入门/jar包模式启动"
                                    }
                              ]
                        },
                        {
                              "text": "02-页面开发",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "页面开发[编码模型vue]",
                                          "link": "/environment/02-页面开发/页面开发编码模型vue"
                                    },
                                    {
                                          "text": "页面开发[vue]",
                                          "link": "/environment/02-页面开发/页面开发vue"
                                    }
                              ]
                        },
                        {
                              "text": "03-服务开发",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "流程开发",
                                          "link": "/environment/03-服务开发/流程开发"
                                    },
                                    {
                                          "text": "微服务开发",
                                          "link": "/environment/03-服务开发/微服务开发"
                                    },
                                    {
                                          "text": "组件安装",
                                          "link": "/environment/03-服务开发/组件安装"
                                    },
                                    {
                                          "text": "Action接口开发",
                                          "link": "/environment/03-服务开发/Action接口开发"
                                    },
                                    {
                                          "text": "rest接口开发",
                                          "link": "/environment/03-服务开发/rest接口开发"
                                    }
                              ]
                        },
                        {
                              "text": "04-部署调试",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "打包发布",
                                          "link": "/environment/04-部署调试/打包发布"
                                    },
                                    {
                                          "text": "前后端分离部署",
                                          "link": "/environment/04-部署调试/前后端分离部署"
                                    },
                                    {
                                          "text": "热部署",
                                          "link": "/environment/04-部署调试/热部署"
                                    },
                                    {
                                          "text": "远程调试",
                                          "link": "/environment/04-部署调试/远程调试"
                                    },
                                    {
                                          "text": "F10快速开始",
                                          "link": "/environment/04-部署调试/F10快速开始"
                                    },
                                    {
                                          "text": "vue部署",
                                          "link": "/environment/04-部署调试/vue部署"
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/mac/": [
            {
                  "text": "Mac",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/mac/"
                        },
                        {
                              "text": "Mole 分阶段清理执行清单",
                              "link": "/mac/mole-cleanup-runbook"
                        },
                        {
                              "text": "Mole 使用手册（macOS 系统清理与优化工具）",
                              "link": "/mac/mole-usage-guide"
                        },
                        {
                              "text": "Mac 上的 Git 仓库管理指南",
                              "link": "/mac/git-repository-management"
                        }
                  ]
            }
      ],
      "/实操指南/": [
            {
                  "text": "实操指南",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/实操指南/"
                        },
                        {
                              "text": "访问系统",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/实操指南/访问系统/"
                                    },
                                    {
                                          "text": "本地访问与登录",
                                          "link": "/实操指南/访问系统/本地访问与登录"
                                    }
                              ]
                        },
                        {
                              "text": "开发环境启动",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/实操指南/开发环境启动/"
                                    },
                                    {
                                          "text": "后端：Tomcat 插件（war）启动",
                                          "link": "/实操指南/开发环境启动/后端-tomcat插件启动"
                                    },
                                    {
                                          "text": "前端：Vue 组件化（pnpm workspace + vue-web）启动",
                                          "link": "/实操指南/开发环境启动/前端-vue组件化启动"
                                    }
                              ]
                        },
                        {
                              "text": "准备环境",
                              "collapsed": false,
                              "items": [
                                    {
                                          "text": "概览",
                                          "link": "/实操指南/准备环境/"
                                    },
                                    {
                                          "text": "01-确认 MySQL 服务与版本",
                                          "link": "/实操指南/准备环境/01-确认MySQL服务与版本"
                                    },
                                    {
                                          "text": "02-创建数据库与账号权限",
                                          "link": "/实操指南/准备环境/02-创建数据库与账号权限"
                                    },
                                    {
                                          "text": "03-连接验证（DBeaver + 命令行）",
                                          "link": "/实操指南/准备环境/03-连接验证"
                                    }
                              ]
                        }
                  ]
            }
      ],
      "/原生APP/": [
            {
                  "text": "原生APP",
                  "items": [
                        {
                              "text": "概览",
                              "link": "/原生APP/"
                        },
                        {
                              "text": "华为应用市场（AppGallery）上架指南",
                              "link": "/原生APP/华为AppGallery上架指南"
                        },
                        {
                              "text": "Android App 上架及账号申请详细指南",
                              "link": "/原生APP/Android-App上架通用指南"
                        },
                        {
                              "text": "Android 多应用市场上架手册（OPPO / 小米 / VIVO / 荣耀 / 一加 / iQOO 等）",
                              "link": "/原生APP/Android多市场上架手册"
                        },
                        {
                              "text": "uni-app 一键发布到应用市场完整操作指南",
                              "link": "/原生APP/uniapp一键发布指南"
                        }
                  ]
            }
      ]
},

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lipeng9401222/my-blog-knowledge' }
    ],

    // 搜索
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          }
        }
      }
    },

    // 页脚
    footer: {
      message: '基于 VitePress 构建',
      copyright: 'Copyright © 2026-present'
    },

    // 编辑链接
    editLink: {
      pattern: 'https://github.com/lipeng9401222/my-blog-knowledge/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    // 最后更新时间
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    // 文档页脚
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 大纲配置
    outline: {
      label: '页面导航',
      level: [2, 3]
    },

    // 返回顶部
    returnToTopLabel: '返回顶部',

    // 侧边栏菜单标签
    sidebarMenuLabel: '菜单',

    // 暗黑模式切换
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  },

  // Head 配置
  head: [
    [
      'script',
      { id: 'default-light-migration' },
      `try{if(!localStorage.getItem('vp-default-light-v1')){localStorage.setItem('vp-default-light-v1','1');if(localStorage.getItem('vitepress-theme-appearance')==='auto'){localStorage.setItem('vitepress-theme-appearance','light')}}}catch(e){}`
    ],
    ['link', { rel: 'icon', href: '/my-blog-knowledge/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }]
  ],

  // Markdown 配置
  markdown: {
    lineNumbers: true,
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    }
  },

  // 构建配置
  srcDir: '.',
  outDir: '.vitepress/dist',
  cacheDir: '.vitepress/cache'
})
