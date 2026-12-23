
import { DataStore, Language } from './types';

// Profile image stored in the repository
export const PROFILE_IMAGE = 'https://raw.githubusercontent.com/chapteronecloud/zyy_website/main/files/Profile%20Picture.png';
export const PROFILE_IMAGE_SIZE = 'w-40 h-40 md:w-52 md:h-52'; // 调小尺寸
export const PROFILE_IMAGE_FILTER = ''; 



export const CONTENT: DataStore = {
  [Language.EN]: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Tech Stack",
      volunteer: "Volunteer",
      schoolActivity: "School Activity",
      resume: "Resume"
    },
    hero: {
      name: "Yiyun Zhang",
      title: "Quantitative Finance Student",
      subtitle: "Data-Driven Alpha Generation",
      intro: "NUS-SJTU MSc in Quantitative Finance Student | CUFE FinTech Graduate. Integrating advanced software engineering (Python, C++, SQL) with financial theory, with experience in multi-factor models, NLP-based risk systems, and high-frequency strategy backtesting.",
      cta: "Contact Me",
      contactInfo: "**Email:** nhzyy17@163.com / zhangyy@u.nus.edu\n**Mobile:** +86 18984324819 / +65 83412482"
    },
    resumePath: 'https://raw.githubusercontent.com/chapteronecloud/zyywebsite/main/files/Yiyun_Zhang_CV_EN.pdf',
    experience: [
      {
        company: "Innovation Asset Management Co., Ltd.",
        role: "Quantitative Research Intern",
        period: "Apr 2026 – Jul 2026",
        summary: [
          "Developed ~30 fundamental factors end to end, lifting after-fee long-side hedged returns by ~5% and cutting turnover by 19%.",
          "Automated the research-report-to-factor-code workflow with a custom Skill; replicated and refined 30+ minute-level price-volume factors (core factors: Rank IC 0.035–0.057).",
          "Reconstructed active buy/sell orders from L2 tick data to produce 8 types of daily and minute-level money flow data."
        ],
        fullDetails: `**Fundamental Factor Development & Price-Volume Integration:**
Handled deep cleaning, preprocessing, and cross-frequency alignment of raw financial data and backtested around 30 factors; once added to the model, they improved after-fee long-side hedged returns by about 5% and reduced turnover by 19%. Also explored using fundamental states to condition price-volume factors (gating and conditional sorting), extending how fundamental data is used.

**Skill-Based Automation & High-Frequency Factor Replication:**
Developed a Skill that automates the workflow from research report interpretation to factor code. Replicated and independently refined 30+ minute-level price-volume factors based on market microstructure and economic rationale; core factors achieved a validation-period Rank IC of 0.035–0.057 and annualised long-side excess returns of 10%–14%, with average daily turnover reduced to about 12% by converting signals to a lower frequency. Rebuilt ineffective factors by redesigning their construction, for example raising one factor's annualised long-side excess return from -0.3% to 11.4%.

**Active Order Flow Reconstruction from L2 Tick Data:**
Reconstructed active buy and sell orders by order ID from tick-by-tick trade and order data; adaptively classified them as extra-large, large, medium, or small using each stock's order-value quantiles over the past 20 days; generated 8 types of daily and minute-level money flow data as inputs for subsequent factor construction.`
      },
      {
        company: "Shanghai Redwall Taihe Fund Management",
        role: "Quantitative Modeling Intern",
        period: "Nov 2025 – Mar 2026",
        summary: [
          "Developed a Patch-based MLP stock selection model; post-ensemble with the benchmark, strategy returns rose by over 4.3% in relative terms and IC improved by over 2%.",
          "Built a multi-task learning framework integrating market-level signals, achieving a 1.67% relative return boost.",
          "Mined high-frequency factors end to end with an LSTM-GAT model, contributing ~3% in incremental Alpha."
        ],
        fullDetails: `**Deep Time-Series Stock Selection & Architecture Optimization:**
Developed a Patch-based MLP architecture using A-share panel data (3,000+ features) to capture long-short term dependencies. Optimized feature structures and factor selection; post-ensemble with the benchmark, strategy returns rose by over 4.3% in relative terms and IC improved by over 2%.

**Multi-Task Learning (MTL) Framework:**
Built a Hard Parameter Sharing MTL model to integrate market-level signals with stock predictions. Mitigated gradient conflicts between primary and auxiliary tasks, achieving a 1.67% relative return boost.

**End-to-End High-Frequency Factor Mining:**
Fused minute-level and daily data using a PyTorch-based LSTM-GAT model. Captured multi-scale temporal features and cross-sectional correlations, contributing ~3% in incremental Alpha.`
      },
      {
        company: "Lianhai Capital Asset Management",
        role: "Macro Quantitative Strategy Intern",
        period: "Feb 2025 – Jun 2025",
        summary: [
          "Built Treasury Yield Forecasting Model with 20+ macro factors.",
          "Deployed Factor Timing Strategy (17.96% annual return).",
          "Applied Black-Litterman Macro Allocation."
        ],
        fullDetails: `**Treasury Yield Forecasting Model:**
Designed 20+ macroeconomic factors and optimised factor selection via Granger causality tests and AIC/BIC criteria to identify leading relationships with risk/return metrics; built factor models to forecast returns and identify risk metrics; quantified marginal factor contributions and set thresholds for portfolio adjustment.

**Factor Timing Strategy (Deployed):**
Architected trend-following/reversal signals into tactical strategies; consolidated multi-strategy outputs at a single-asset level via Mean-Variance Optimisation; optimised allocations by integrating overall and tail risk management using Calmar and Sharpe ratios; achieved a 17.96% annual return, Sharpe 1.77, Max DD: -10.29%.

**Black-Litterman Macro Allocation:**
Integrated macro scenario probability forecasts with asset return expectations into BLviews; calibrated uncertainty parameters using inverse-probability weighting; calculated equilibrium returns across 16 scenarios via MVO with scenario-weighted averages; Sharpe ratio 1.06 vs. 0.9 benchmark; annualised return 5.7% vs. 4.66%.`
      },
      {
        company: "Huatai Securities",
        role: "Financial Engineering Intern",
        period: "Sep 2024 – Jan 2025",
        summary: [
          "Created ETF Flow-based Sector Rotation Strategy (>20% return).",
          "Developed Multi-Period Brinson Attribution Model.",
          "Built Convertible Bond Fund Exposure Estimation Model."
        ],
        fullDetails: `**ETF Flow-based Sector Rotation Strategy:**
Built long-short portfolios using flow-based signals from 28 ETFs; backtesting showed contrarian predictive power under extreme flows, delivering >20% annualised return, Sharpe >1, and ~70% win rate.

**Multi-Period Brinson Attribution Model Development:**
Built a framework with daily sector-level position and return data, enabling granular P&L decomposition to sector-day dimensions; designed rolling-window smoothing using the GRAP algorithm; automated data processing via WindPy, formally integrated into the annual review process.

**Convertible Bond Fund Exposure Estimation Model:**
Developed a real-time positioning system integrating quadratic programming with prior positions estimated via ridge regression with PCA dimensionality reduction to resolve bond index multicollinearity; constructed customised indices incorporating quarterly holdings, enabling tactical allocation.`
      },
      {
        company: "Cardinal Operations",
        role: "Data Analyst Intern",
        period: "Jun 2024 – Sep 2024",
        summary: [
          "Optimized Smart Port Scheduling (150k+ records).",
          "Airline Revenue Forecasting using regression models."
        ],
        fullDetails: `**Smart Port Scheduling Project:**
Analysed 150k+ port operation records with SQL/Python; built efficiency models to identify key drivers and support scheduling optimisation; mapped end-to-end workflow; proposed dispatching rules and bottleneck solutions adopted by the algorithm team, improving unloading efficiency.

**Airline Revenue Forecasting:**
Processed large-scale flight data and designed multi-dimensional features for revenue prediction; applied Python and Excel to find key drivers; produced 12 validated variables adopted in regression models and integrated into revenue management strategies.`
      }
    ],
    skills: [
      { 
        category: "Software Engineering", 
        items: [
          { name: "Python", level: "Advanced", description: "**Project Experience:**\n\n• **Treasury Yield Model:** Constructed 20+ macro factors using pandas/numpy; factor selection via Granger causality/AIC/BIC.\n• **Factor Timing:** Implemented strategy using cvxpy/scipy.optimize for Mean-Variance Optimization.\n• **ETF Rotation:** Built backtesting framework with backtrader.\n• **NLP System:** Built Siamese neural networks and fine-tuned Chinese-RoBERTa using PyTorch and Transformers." },
          { name: "C++", level: "Intermediate", description: "**Core Competency:**\n\n• Gained a solid foundation in OOP, data structures (linked lists, trees, graphs) and algorithms (sorting, dynamic programming).\n• **Projects:** Applied in mini banking management system.\n• **Competition:** Enhanced problem-solving skills through 'Blue Bridge Cup' algorithm training." },
          { name: "MySQL", level: "Advanced", description: "**Database Management:**\n\n• Wrote complex SQL queries for multi-table joins to identify operational bottlenecks in port optimization projects (Cardinal Operations).\n• Designed and managed cloud SQL databases for earnings call studies, handling hundreds of thousands of records." },
          { name: "MATLAB", level: "Intermediate", description: "**Financial Modeling:**\n\n• Applied Financial Toolbox and Optimization Toolbox.\n• Implemented Black-Litterman models and Dynamic Nelson-Siegel models for yield curve analysis." }
        ] 
      },
      { 
        category: "Data & Analytics", 
        items: [
          { name: "Stata", level: "Advanced", description: "**Empirical Analysis:**\n\n• Executed full analysis on 'Impact of Executives' Academic Experience on P/E Ratios'.\n• Employed panel data fixed-effects models and robustness checks for PEAD research." },
          { name: "Excel VBA", level: "Intermediate", description: "**Automation:**\n\n• Automated cleaning, categorization, and aggregation of flight sales data and port operation reports, significantly improving processing efficiency." },
          { name: "Machine Learning", level: "Advanced", description: "**Techniques:**\n\n• PCA dimensionality reduction.\n• Ridge Regression.\n• LSTM for time-series forecasting.\n• Siamese Neural Networks for semantic similarity." },
          { name: "Deep Learning", level: "Advanced", description: "**Techniques & Frameworks:**\n\n• PyTorch for model training and optimization.\n• Transformer architecture applications for NLP tasks.\n• LightTS and other deep learning time-series models.\n• BERT fine-tuning for domain-specific tasks.\n• Advanced neural network architectures for financial modeling." }
        ] 
      },
       { 
        category: "Language", 
        items: [
          { name: "English", level: "IELTS 7 / GRE 322", description: "Proficient working proficiency in financial and technical contexts." },
          { name: "Mandarin", level: "Native", description: "Native speaker." }
        ] 
      }
    ],
    projects: [
      {
        title: "Multi-Agent Automated Factor Mining System (Auto Research)",
        role: "Independent Project",
        period: "Sep 2026 – Present",
        description: "Built an unattended dual-loop research system inspired by Karpathy's autoresearch: the inner loop iterates on factors and validates their logic, while the outer loop supervises the inner one. Separate agents handle hypothesis generation, code implementation, code review, and evaluation, with safeguards against overfitting. Every candidate factor starts from a written economic hypothesis and must pass checks on cross-sectional distribution, outliers, coverage, and code-logic consistency before formal evaluation. Humans set research themes, benchmarks, and admission rules and review suspicious factors; the scorer and out-of-sample data are fully locked away from the agents.",
        tags: ["Multi-Agent", "LLM", "Factor Mining"]
      },
      {
        title: "UBS Finance Challenge – China Crystal Ball Track",
        role: "Team Leader · National Top 6 Finalist",
        period: "May 2024 – Jun 2024",
        description: "Engineered an LLM-Agent Collaboration System (GPT-4o + RAG) to automate daily market analysis reports. Built a proprietary A-share macro integrated data corpus and applied FinBERT for sentiment analysis.",
        tags: ["LLM", "Python", "RAG", "FinBERT"]
      },
      {
        title: "Macro Risk NLP Identification System",
        role: "Independent Project",
        period: "May 2025 – Jun 2025",
        description: "Built a web crawler collecting 17K financial news articles. Fine-tuned Chinese-RoBERTa-wwm-ext & FinBERT-Tone-Chinese models for real-time sentiment quantification across ten macro risk labels. Designed composite risk factors and imitated Barra-style exposure regression; developed interactive dashboard for risk identification and sentiment analytics.",
        tags: ["NLP", "Deep Learning", "Web Crawling", "Dashboard"]
      },
      {
        title: "The Moderating Role of Incremental Information in Earnings Conference Calls on PEAD",
        role: "Independent Research",
        period: "Jun 2024 – Jun 2025",
        description: "Managed 500K+ data cleaning & modeling; quantified MD&A/call disclosure gaps via Siamese NN and large financial language models. Proposed incremental information hypothesis; empirically demonstrated higher incremental information reduces Post-Earnings Announcement Drift effects, offering actionable insights for investment and risk management.",
        tags: ["NLP", "Financial Research", "Machine Learning", "Data Analysis"]
      },
      {
        title: "Treasury Yield Curve Modeling & Macro Forecasting",
        role: "Team Leader",
        period: "Oct 2024 – Dec 2024",
        description: "Replaced classical VAR with Time-Varying Parameter VAR to estimate dynamic predictive power of yield curve on GDP and CPI. Extracted dynamic Nelson-Siegel factors using Python and MATLAB; applied MCMC Bayesian estimation and wavelet phase spectrum analysis to evaluate the time-frequency predictive features of interest rate factors and their interactions with macroeconomic variables.",
        tags: ["Macro Modeling", "Time Series", "Python", "MATLAB"]
      },
      {
        title: "Factor Momentum Replication & Localisation",
        role: "Team Leader",
        period: "Oct 2024 – Dec 2024",
        description: "Reproduced the paper's full framework and methodology; processed 47 anomaly factors and engineered principal component factors via Python; developed time-series momentum strategies, validating the relationship between factor momentum and momentum factor and the persistent momentum effects in high-eigenvalue factor dimensions. Developed a proprietary database of 14 A-share factors, conducted China market validation and comparative analysis.",
        tags: ["Quant Strategy", "Factor Analysis", "Python", "Research"]
      }
    ],
    volunteer: [
      {
        role: "Volunteer",
        organization: "China Finance Annual Meeting",
        period: "Oct 2023",
        description: "Assisted in on-site organization for 1200+ scholars. Managed guest reception and agenda guidance for the 'Digital Finance and RegTech' sub-forum, ensuring smooth proceedings for keynote speakers.",
        link: "https://mp.weixin.qq.com/s/EWT2IwncJYvDHxJb1yEPDw"
      },
      {
        role: "Volunteer Teacher",
        organization: "Teach for China (Dream Big Teacher)",
        period: "Feb 2023 - May 2023",
        description: "Participated in the 'Service Learning' model. Supported rural education initiatives to foster student growth while deepening personal understanding of educational equity ('Educating others, finding oneself').",
        link: "https://mp.weixin.qq.com/s/pHnpRysn9FbN0zHP_CXpIA"
      },
      {
        role: "Field Researcher",
        organization: "Peking University CHARLS",
        period: "Jul 2023 - Aug 2023",
        description: "Conducted a 2-month field survey in Yunnan. Interviewed elderly populations on health, cognition, medical insurance, and income. Analyzed data to provide feasibility suggestions for medical and elderly care policies.",
        link: "https://charls.pku.edu.cn/"
      }
    ],
    schoolActivity: [
      {
        role: "Member",
        organization: "CUFE Blockchain Club",
        period: "",
        description: "Active member of the Blockchain Club at Central University of Finance and Economics."
      },
      {
        role: "Member",
        organization: "Investment Banking and Consulting Association (ICAC) at CUFE",
        period: "",
        description: "Active member of the Investment Banking and Consulting Association at Central University of Finance and Economics."
      },
      {
        role: "Member",
        organization: "Securities Research Association of CUFE",
        period: "",
        description: "Active member of the Securities Research Association at Central University of Finance and Economics."
      },
      {
        role: "Student Cadre",
        organization: "CUFE's Academic Practice Dept",
        period: "",
        description: "Served as student cadre in CUFE's Academic Practice Department."
      }
    ]
  },
  [Language.CN]: {
    nav: {
      about: "关于",
      experience: "实习经历",
      projects: "项目展示",
      skills: "技术栈",
      volunteer: "志愿经历",
      schoolActivity: "学校活动",
      resume: "简历"
    },
    hero: {
      name: "张译匀",
      title: "金融科技 / 量化金融",
      subtitle: "数据驱动 · 量化赋能",
      intro: "新加坡国立大学—上海交通大学量化金融硕士在读，中央财经大学金融科技专业本科毕业。兼具扎实的数理统计基础与 Python/C++ 编程能力，曾在多家机构完成多因子模型构建、NLP 情感分析及策略回测归因等实战项目。",
      cta: "联系我",
      contactInfo: "**邮箱：** nhzyy17@163.com / zhangyy@u.nus.edu\n**手机：** +86 18984324819 / +65 83412482"
    },
    resumePath: 'https://raw.githubusercontent.com/chapteronecloud/zyywebsite/main/files/Yiyun_Zhang_CV_CN.pdf', 
    experience: [
      {
        company: "因诺资产管理有限公司",
        role: "量化研究实习生",
        period: "2026年4月 – 2026年7月",
        summary: [
          "全流程开发约30个基本面因子，入模后费后多头对冲收益提升约5%，换手降低19%。",
          "开发 Skill 自动化“研报解读→因子代码”流程，复现并优化30+个分钟级量价因子，核心因子 Rank IC 0.035~0.057。",
          "基于 L2 逐笔数据重构主动大小单，生成8类日频及分钟级资金流数据。"
        ],
        fullDetails: `**基本面因子全流程开发与量价融合：**
负责原始金融数据的深度清洗、预处理及跨频率对齐，完成约 30 个因子的回测，入模后费后多头对冲收益提升约 5%、换手降低 19%；并探索用基本面状态调节量价因子（门控、条件排序），扩展基本面数据的使用方式。

**Skill 自动化与高频因子复现扩展：**
开发 Skill 自动化“研报解读→因子代码”流程，基于市场微观结构与经济逻辑，复现并独立优化 30+ 个分钟级量价因子，核心因子验证段 Rank IC 0.035~0.057、多头年化超额 10%~14%，通过低频化方式降低日均换手至约 12%；通过改造因子构造流程，将无效因子重构，如某因子多头年化超额由 -0.3% 提升至 11.4%。

**L2 逐笔数据重构主动大小单：**
基于逐笔成交与逐笔委托按订单号还原主动买卖订单，以个股过去 20 日订单金额分位数自适应划分超大/大/中/小单，生成 8 类日频及分钟级资金流数据，为后续构造因子提供字段。`
      },
      {
        company: "上海红墙泰和基金管理有限公司",
        role: "量化建模实习生",
        period: "2025年11月 – 2026年3月",
        summary: [
          "开发基于 Patch-based MLP 的深度时序选股模型，与实盘 Benchmark 融合后策略收益率相对提升超4.3%，IC 提升超2%。",
          "构建多任务学习框架融入市场信息，收益率相对提升1.67%。",
          "构建 LSTM-GAT 端到端高频因子挖掘模型，新增 Alpha 增量收益贡献3%左右。"
        ],
        fullDetails: `**深度时序选股模型开发与架构优化：**
基于 A 股全市场面板数据（覆盖约 3000 个高维特征），设计并融合了基于 Patch-based MLP 的架构，旨在解决长短期依赖问题。后续通过改良特征输入结构，并实施特定模型导向的因子筛选，该模型与实盘模型 Benchmark 进行 Ensemble 后，策略收益率相对提升超 4.3%，IC 提升超 2%。

**基于多任务学习的市场信息融入：**
针对单一“个股预测”任务难以捕捉整体市场风格，构建硬参数共享的多任务学习框架，引入真实市场指数预测作为辅助任务，利用梯度优化算法缓解了主辅任务间的梯度冲突，收益率相对提升了 1.67%。

**端到端高频数据时序因子挖掘模型：**
创新性地融合分钟频量价与日频数据，捕捉多时间尺度的时序特征，利用 PyTorch 构建 LSTM-GAT 模型，同时捕捉日内高频时序波动与截面关联特征，提供了新增的 Alpha 增量收益贡献 3% 左右。`
      },
      {
        company: "北京星鹏联海私募基金管理有限公司",
        role: "宏观对冲策略实习生",
        period: "2025年2月 – 2025年6月",
        summary: [
          "设计国债收益率预测模型（20+宏观因子）。",
          "实盘部署技术因子增强策略（年化17.96%）。",
          "应用Black-Litterman模型优化资产配置。"
        ],
        fullDetails: `**国债收益率预测模型：**
设计了20多个宏观经济因子，并通过 Granger 因果检验和 AIC/BIC 标准优化因子选择，以识别与风险/回报指标的领先关系；构建因子模型以预测回报并识别风险指标；量化边际因子贡献并设定投资组合调整的阈值。

**技术因子增强配置（已进入实盘部署）：**
将多种技术因子趋势跟踪/反转信号特点构建到单边策略中，利用均值-方差优化在单资产层面整合多策略组合；结合全局与尾部风险控制，通过卡玛比与夏普比优化权重配置，实现仓位调整与收益增强。增强策略年化收益至 17.96%，夏普比率 1.77，最大回撤压降至 -10.29%。

**Black-Litterman 宏观配置优化：**
整合宏观概率预测与资产预期收益为 BL 模型观点，运用宏观情景概率倒数调整不确定性参数；针对 16 种宏观情景，基于 MVO 以历史宏观情景概率均值加权计算市场均衡收益。夏普比率提升至 1.06（基准 0.9），年化收益达 5.7%（基准 4.66%）。`
      },
      {
        company: "华泰证券",
        role: "金融工程组实习生",
        period: "2024年9月 – 2025年1月",
        summary: [
          "ETF资金流行业轮动策略（年化>20%）。",
          "搭建多期Brinson归因框架。",
          "开发可转债基金仓位实时估算模型。"
        ],
        fullDetails: `**基于 ETF 资金流构建行业轮动策略：**
提取代表性的 28 个行业 ETF，设计资金流信号指标及资金偏好因子，结合行业分位数构建多空组合；制定调仓规则与择时机制，完成策略开发与稳定性分析。运用长期样本数据（2015–2024）进行回测，结果显示策略在极端资金流情况下具有显著反向预测力，年化收益超过 20%，Sharpe 比率>1，月度胜率接近 70%。

**多期 Brinson 归因模型构建：**
搭建多期 Brinson 归因框架，处理每日行业级持仓与收益数据，支持精细化至行业-日度维度的收益拆解。基于 GRAP 算法设计滚动窗口进行跨期平滑归因，结合 WindPy 自动化数据处理，提升归因结果一致性与分析效率，模型被纳入年度分析流程。

**可转债基金仓位实时估算模型开发：**
搭建估算模型，融合多方法回归框架（OLS/岭回归/Lasso/二次规划），用 PCA 降维解决债券指数共线性。引入季报重仓构建定制化指数，提升拟合精度，系统在非季报时段稳定输出高频仓位估算结果，辅助策略。`
      },
      {
        company: "杉数科技",
        role: "数据分析非标线岗实习生",
        period: "2024年6月 – 2024年9月",
        summary: [
          "海港智能排产数据分析（15万+数据）。",
          "航班销售额预测特征工程。"
        ],
        fullDetails: `**某海港智能排产数据分析与优化：**
用 SQL 与 Python 分析 15 万港口作业数据，构建翻车机效率分析模型，识别关键因素，支撑调度策略优化。梳理全流程作业逻辑，提炼影响吞吐效率的调度规则推动智能排产系统设计。

**航班销售额预测前置分析：**
处理并结构化数万条航班数据，围绕 4 个维度设计特征，构建销售额预测所需的关键变量体系。运用 Python 与 Excel 完成特征工程与可视化分析，识别对销售额影响的关键变量（如节假日敏感度、起飞时间段），辅助后续模型变量筛选与策略优化。`
      }
    ],
    projects: [
      {
        title: "基于多Agent的因子自动挖掘系统 (Auto Research)",
        role: "独立开发",
        period: "2026年9月 – 至今",
        description: "借鉴 Karpathy autoresearch 搭建无人值守的双层循环：内循环迭代因子并验证逻辑，外循环监督内循环；拆分假设生成、代码实现、Code Review 与评估 Agent，并设置防过拟合机制。每个候选因子先写经济假设再编码，逐一检查截面分布、极值、覆盖率及代码与逻辑的一致性，通过后才进入正式评估。人工负责划定研究主题与基准、制定入库规则并复核可疑因子，评分器与样本外数据对 Agent 完全锁死。",
        tags: ["多Agent", "大语言模型", "因子挖掘"]
      },
      {
        title: "瑞银金融精英挑战赛 (UBS)",
        role: "队长 · AIGC全国 TOP6",
        period: "2024年5月 – 2024年6月",
        description: "设计LLM-Agent协同系统（GPT-4o + RAG）自动生成每日市场分析报告。构建A股宏观综合数据库，应用FinBERT进行非结构化文本的情绪量化分析。",
        tags: ["大语言模型", "Python", "RAG", "FinBERT"]
      },
      {
        title: "宏观风险NLP识别系统",
        role: "独立项目",
        period: "2025年5月 – 2025年6月",
        description: "搭建爬虫采集1.7万条财经新闻，微调Chinese-RoBERTa-wwm-ext与FinBERT-Tone-Chinese模型，实现十个宏观风险标签的实时情绪量化。设计复合风险因子并模仿Barra风格暴露度回归；开发交互式仪表盘用于风险识别与情绪分析。",
        tags: ["NLP", "深度学习", "网络爬虫", "仪表盘"]
      },
      {
        title: "财报电话会议增量信息对PEAD的调节作用研究",
        role: "独立研究",
        period: "2024年6月 – 2025年6月",
        description: "管理50万+数据清洗与建模；通过Siamese神经网络和大规模金融语言模型量化MD&A/电话会议披露差异。提出增量信息假说；实证证明更高的增量信息可降低盈余公告后漂移（PEAD）效应，为投资与风险管理提供可行见解。",
        tags: ["NLP", "金融研究", "机器学习", "数据分析"]
      },
      {
        title: "国债收益率曲线建模与宏观预测",
        role: "队长",
        period: "2024年10月 – 2024年12月",
        description: "用时变参数VAR替代经典VAR，估计收益率曲线对GDP和CPI的动态预测能力。使用Python和MATLAB提取动态Nelson-Siegel因子；应用MCMC贝叶斯估计与小波相位谱分析，评估利率因子的时频预测特征及其与宏观经济变量的交互作用。",
        tags: ["宏观建模", "时间序列", "Python", "MATLAB"]
      },
      {
        title: "因子动量复制与本土化研究",
        role: "队长",
        period: "2024年10月 – 2024年12月",
        description: "完整复现论文框架与方法论；处理47个异象因子并通过Python构建主成分因子；开发时序动量策略，验证因子动量与动量因子之间的关系以及高特征值因子维度中的持续动量效应。构建包含14个A股因子的专有数据库，进行中国市场验证与对比分析。",
        tags: ["量化策略", "因子分析", "Python", "研究"]
      }
    ],
    skills: [
      { 
        category: "编程语言", 
        items: [
          { name: "Python", level: "熟练 (Advanced)", description: "**项目经验：**\n\n• **国债收益率预测模型**：使用 pandas/numpy 构建20+宏观因子，通过 Granger/AIC/BIC 进行因子筛选。\n• **因子择时策略**：使用 cvxpy/scipy.optimize 实现均值-方差优化。\n• **ETF 轮动**：使用 backtrader 构建策略回测。\n• **NLP 系统**：使用 PyTorch 和 Transformers 微调 Chinese-RoBERTa 和构建 Siamese 神经网络。" },
          { name: "C++", level: "中级 (Intermediate)", description: "**核心能力：**\n\n• 具备扎实的面向对象编程基础，熟悉数据结构（链表、树、图）和算法（排序、动态规划）。\n• **应用**：开发迷你银行管理系统。\n• **竞赛**：通过“蓝桥杯”全国软件和信息技术专业人才大赛进行高强度算法训练。" },
          { name: "MySQL", level: "熟练 (Advanced)", description: "**数据库管理：**\n\n• 编写复杂 SQL 查询（多表连接）以识别港口运营瓶颈（杉数科技项目）。\n• 设计和管理云 SQL 数据库以存储财报电话会议数据（数十万条记录）。" },
          { name: "MATLAB", level: "中级 (Intermediate)", description: "**金融建模：**\n\n• 应用 Financial Toolbox 和 Optimization Toolbox。\n• 实现 Black-Litterman 模型和动态 Nelson-Siegel 模型。" }
        ] 
      },
      { 
        category: "数据分析", 
        items: [
          { name: "Stata", level: "熟练 (Advanced)", description: "**实证分析：**\n\n• 对“高管学术经历对 P/E 比率的影响”进行全实证分析（描述性统计、多重共线性测试、OLS 回归、内生性分析）。\n• 在 PEAD 研究中应用面板数据固定效应模型和稳健性检验。" },
          { name: "Excel VBA", level: "中级 (Intermediate)", description: "**自动化：**\n\n• 编写 VBA 脚本自动化清洗、分类和聚合航班销售数据及港口运营报告，显著提高数据处理效率。" },
          { name: "机器学习", level: "熟练 (Advanced)", description: "**技术应用：**\n\n• PCA 降维解决多重共线性。\n• 岭回归 (Ridge Regression)。\n• LSTM 进行时间序列预测。\n• Siamese 神经网络计算语义相似度。" },
          { name: "深度学习", level: "熟练 (Advanced)", description: "**技术与框架：**\n\n• 使用 PyTorch 进行模型训练与优化。\n• Transformer 架构在 NLP 任务中的应用。\n• LightTS 等深度学习时序模型。\n• BERT 微调用于领域特定任务。\n• 用于金融建模的高级神经网络架构。" }
        ] 
      },
      { 
        category: "语言能力", 
        items: [
          { name: "英语", level: "IELTS 7 / GRE 322", description: "熟练的工作能力，能够阅读英文文献及进行专业沟通。" },
          { name: "普通话", level: "母语", description: "母语。" }
        ] 
      }
    ],
    volunteer: [
      {
        role: "志愿者",
        organization: "中国金融学年会",
        period: "2023年10月",
        description: "协助年会现场组织协调，服务1200余名专家学者。负责“数字金融与监管科技”分论坛的嘉宾签到、议程引导与突发情况处理，确保会议顺利进行。",
        link: "https://mp.weixin.qq.com/s/EWT2IwncJYvDHxJb1yEPDw"
      },
      {
        role: "支教老师",
        organization: "美丽中国 (Teach for China)",
        period: "2023年2月 - 2023年5月",
        description: "参与“梦想大老师”项目。秉持“以学生为中心”的价值观，通过“服务学习”模式，在实现个人成长的同时加深对乡村教育的理解，助力教育公平。",
        link: "https://mp.weixin.qq.com/s/pHnpRysn9FbN0zHP_CXpIA"
      },
      {
        role: "田野调查员",
        organization: "北京大学 CHARLS 项目",
        period: "2023年7月 - 2023年8月",
        description: "在云南进行为期2个月的田野调查。运用深度访谈技巧调研老年人健康、医保及收入状况，分析数据并形成医疗养老政策可行性建议。",
        link: "https://charls.pku.edu.cn/"
      }
    ],
    schoolActivity: [
      {
        role: "成员",
        organization: "中央财经大学区块链协会",
        period: "",
        description: "中央财经大学区块链协会成员。"
      },
      {
        role: "成员",
        organization: "中央财经大学投行咨询协会 (ICAC)",
        period: "",
        description: "中央财经大学投行咨询协会成员。"
      },
      {
        role: "成员",
        organization: "中央财经大学证券研究会",
        period: "",
        description: "中央财经大学证券研究会成员。"
      },
      {
        role: "学生干部",
        organization: "中央财经大学学术实践部",
        period: "",
        description: "担任中央财经大学学术实践部学生干部。"
      }
    ]
  }
};
