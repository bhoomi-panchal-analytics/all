{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const L=s=>s.split(';').map(x=>x.trim()).filter(Boolean);
const lnk=(t,u,d)=>({t,u,d});

const SCHOOLS=[
{n:'Business Administration & Corporate Strategy',why:'How a company is actually built, managed and operated.',p:'Strategist',
 g:[['Subjects','Management: classical, scientific, behavioural and modern;Organisational behaviour: leadership, motivation, culture, incentives;Corporate strategy: competitive advantage, business models, market entry;Business operations: supply chains, procurement, inventory, logistics;Entrepreneurship: startups, business models, scaling;Corporate governance: boards, shareholders, accountability;Business law: contracts, corporate law, compliance, competition']],
 c:'Toyota — lean manufacturing and operational excellence;Apple — ecosystem strategy and pricing power;Amazon — platform economics and logistics;Reliance Industries — diversification and capital allocation;Tata Group — conglomerate management and governance',
 a:'Analyse how Reliance Industries operates across its major business segments: revenue engines, cost structures, competitive advantages and risks.',
 m:[lnk('The Five Competitive Forces That Shape Strategy','https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy','Porter, HBR — the core industry-analysis framework'),lnk('MIT OpenCourseWare — strategy & management','https://ocw.mit.edu/search/?q=strategy','Sloan lecture notes, cases and readings'),lnk('Y Combinator Startup School','https://www.startupschool.org','Free entrepreneurship curriculum'),lnk('Reliance Industries investor relations','https://www.ril.com','Annual reports and segment results for the assignment'),lnk('Tata Group','https://www.tata.com','Group structure and governance')]},
{n:'Finance, Investment Banking & Private Equity',why:'A major specialisation: how capital is raised, valued and deployed.',p:'Investor',
 g:[['Subjects','Financial accounting: balance sheet, P&L, cash flow;Corporate finance: WACC, capital structure, cost of capital;Financial modelling: three-statement models, forecasting;Valuation: DCF, comparable companies, precedent transactions;Investment banking: M&A, IPOs, debt and equity issuance;Private equity: LBOs, deal structuring, fund economics;Venture capital: startup valuation, term sheets, cap tables;Portfolio management: asset allocation, diversification;Risk management: VaR, CVaR, stress testing;Fixed income: bonds, duration, yield curves;Derivatives: options, futures, swaps, hedging;Alternative investments: real estate, infrastructure, commodities'],
  ['Private equity lifecycle','Fund structures: GP, LP, management fees and carried interest;Fundraising and institutional investors;Deal sourcing and screening;Due diligence: financial, commercial, legal and operational;Enterprise value and equity value;Leveraged buyout modelling;Debt structuring and repayment schedules;Management incentives and operational improvements;Exit strategies: IPO, strategic sale and secondary buyout;IRR, MOIC, DPI, TVPI and fund performance;Distressed investing and turnaround strategies;Portfolio company monitoring']],
 c:'Blackstone;KKR;Berkshire Hathaway;Carlyle;Major Indian private equity transactions',
 a:'Build an LBO model for a hypothetical Indian manufacturing company: entry valuation, debt financing, cash flows, exit valuation, IRR and MOIC.',
 m:[lnk('Damodaran Online','https://pages.stern.nyu.edu/~adamodar/','Valuation lectures, spreadsheets and the full NYU course'),lnk('Damodaran datasets','https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html','Cost of capital, multiples and risk premia by industry and country'),lnk('MIT 15.401 Finance Theory I','https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/','Lectures on present value, bonds, CAPM and capital budgeting'),lnk('Yale ECON 252 Financial Markets (Shiller)','https://oyc.yale.edu/economics/econ-252','Full video course on markets, banks and risk'),lnk('Berkshire Hathaway shareholder letters','https://www.berkshirehathaway.com/letters/letters.html','Capital allocation in Buffett\'s own words'),lnk('Bain Global Private Equity Report','https://www.bain.com/insights/topics/global-private-equity-report/','Annual state of the PE industry'),lnk('CFA Institute','https://www.cfainstitute.org','Curriculum outlines for investment analysis')]},
{n:'Economics, Monetary Systems & Global Markets',why:'The economic system behind financial markets.',p:'Geopolitical',
 g:[['Topics','Microeconomics and macroeconomics;Money, banking and credit creation;Inflation, deflation and stagflation;Monetary and fiscal policy;Interest rates and central banks;GDP, GNP, productivity and unemployment;Exchange rates and foreign exchange;Government debt and sovereign risk;Economic cycles and recessions;International capital flows;Commodity economics;Emerging markets and developing economies'],
  ['Mathematical component','Supply-demand models and elasticity;IS-LM;AD-AS;Phillips curve;Monetary transmission;Economic forecasting and time-series analysis']],
 c:'2008 financial crisis;Asian Financial Crisis;Japan\'s lost decades;India\'s 1991 liberalisation;Global inflation shock of 2021–2023',a:'',
 m:[lnk('MIT 14.01 Principles of Microeconomics','https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2018/','Gruber\'s full lecture course'),lnk('Khan Academy — Macroeconomics','https://www.khanacademy.org/economics-finance-domain/macroeconomics','AD-AS, money, monetary and fiscal policy'),lnk('How the Economic Machine Works','https://www.youtube.com/watch?v=PHe0bXAIuk0','Dalio\'s 30-minute model of credit cycles'),lnk('Reserve Bank of India','https://www.rbi.org.in','Monetary policy statements, bulletins and data'),lnk('FRED economic data','https://fred.stlouisfed.org','Global macro time series for your own analysis'),lnk('IMF World Economic Outlook','https://www.imf.org/en/Publications/WEO','Global forecasts twice a year')]},
{n:'AI, Technology & the Future of Business',why:'Must evolve continuously — learning only today\'s popular tools is an expensive way to become outdated.',p:'Quant',
 g:[['Curriculum','AI fundamentals: neural networks, deep learning;Generative AI: LLMs, transformers, RAG;AI agents: agentic workflows, tool use, orchestration;Machine learning: supervised, unsupervised, reinforcement learning;Enterprise AI: implementation and automation;AI in finance: forecasting, fraud, risk, research;AI economics: productivity, labour markets, disruption;AI governance: privacy, bias, safety, regulation;Emerging technologies: robotics, quantum computing, semiconductors;Technology strategy: build vs buy, infrastructure, AI economics'],
  ['Practical assignments','Build an AI-powered financial research assistant;Develop an earnings-call analysis tool;Build an AI-based market sentiment model;Evaluate the economics of implementing AI in a traditional business']],
 c:'NVIDIA — technological ecosystems and strategic advantage',a:'',
 m:[lnk('3Blue1Brown — Neural networks','https://www.3blue1brown.com/topics/neural-networks','Visual intuition for deep learning and transformers'),lnk('Karpathy — Neural Networks: Zero to Hero','https://karpathy.ai/zero-to-hero.html','Build GPT from scratch in Python'),lnk('Hugging Face LLM course','https://huggingface.co/learn/llm-course','Transformers, fine-tuning and applications'),lnk('fast.ai Practical Deep Learning','https://course.fast.ai','Top-down applied deep learning'),lnk('Stanford AI Index','https://hai.stanford.edu/ai-index','Annual data on AI progress, investment and adoption'),lnk('OECD.AI policy observatory','https://oecd.ai','AI governance, regulation and adoption data')]},
{n:'Data Science, Quantitative Finance & Mathematical Foundations',why:'Your technical specialisation: from dashboards to mathematical modelling and decision systems.',p:'Quant',
 g:[['Mathematics','Linear algebra;Calculus and multivariable calculus;Probability theory;Statistical inference;Optimisation;Numerical methods;Differential equations;Stochastic processes;Brownian motion;Itô\'s lemma;Stochastic calculus'],
  ['Quantitative finance','CAPM and APT;Markowitz portfolio optimisation;Black-Scholes;Binomial option pricing;Monte Carlo simulation;GARCH and volatility modelling;Hidden Markov Models;Cointegration and pairs trading;Extreme Value Theory;Value at Risk and CVaR;Reinforcement learning in portfolio management;Market microstructure'],
  ['Data engineering and applied AI','Python, SQL and R;APIs and data pipelines;Cloud databases;Time-series databases;Feature engineering;Model validation and backtesting;MLOps and model monitoring;Streamlit and interactive dashboards']],
 c:'',a:'Major project: a regime-aware quantitative portfolio management system integrating GARCH, HMM, portfolio optimisation and CVaR constraints.',
 m:[lnk('MIT 18.06 Linear Algebra (Strang)','https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/','The classic course'),lnk('MIT 18.S096 Mathematics with Applications in Finance','https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/','Time series, stochastic calculus, Itô, Black-Scholes, portfolio theory'),lnk('Machine Learning Specialization (Ng)','https://www.coursera.org/specializations/machine-learning-introduction','Audit free'),lnk('Kenneth French data library','https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html','Factor returns for CAPM/APT tests'),lnk('arch — GARCH in Python','https://arch.readthedocs.io','Volatility models'),lnk('hmmlearn','https://hmmlearn.readthedocs.io','Hidden Markov Models for regimes'),lnk('PyPortfolioOpt','https://pyportfolioopt.readthedocs.io','Mean-variance and CVaR optimisation'),lnk('QuantStart','https://www.quantstart.com','Articles on backtesting and quant trading')]},
{n:'Geopolitics, International Relations & World Events',why:'Understand the world beyond newspaper headlines.',p:'Geopolitical',
 g:[['Topics','Political geography;Realism, liberalism and constructivism;Balance of power;Military and economic power;Energy security;Critical minerals and semiconductor supply chains;US-China strategic competition;India-US relations;India-China relations;Middle East politics;European Union and NATO;Russia and Eurasian geopolitics;BRICS and emerging economies;Sanctions and economic warfare;Global institutions: IMF, World Bank, WTO and UN;Geopolitical risk and capital allocation']],
 c:'US-China trade and technology competition;Russia-Ukraine conflict and energy markets;Red Sea shipping disruptions;OPEC+ and oil pricing;India\'s strategic position in the Indo-Pacific;Semiconductor supply-chain concentration',
 a:'Develop a geopolitical risk assessment of an Indian company with international supply-chain exposure.',
 m:[lnk('CFR Global Conflict Tracker','https://www.cfr.org/global-conflict-tracker','Live map and briefs on conflicts'),lnk('Carnegie India','https://carnegieindia.org','Research on India\'s technology and foreign policy'),lnk('Observer Research Foundation','https://www.orfonline.org','Indian strategic analysis'),lnk('Ministry of External Affairs','https://www.mea.gov.in','Official statements and bilateral documents'),lnk('International Energy Agency','https://www.iea.org','Energy security and critical minerals reports')]},
{n:'International Trade, Commerce & Business Practices',why:'Where economics, geopolitics, finance and operations meet.',p:'Strategist',
 g:[['Topics','Trade theories: absolute advantage, comparative advantage, Heckscher-Ohlin;Balance of payments;Current and capital accounts;Tariffs, quotas and subsidies;Free trade agreements;WTO rules and dispute settlement;Import-export documentation;Incoterms 2020;Letters of credit;Documentary collections;Trade finance;Foreign exchange risk and hedging;Supply-chain finance;Customs duties and taxation;Transfer pricing;Global value chains;Export credit and insurance']],
 c:'India\'s trade agreements;China\'s manufacturing ecosystem;Vietnam\'s export growth;The global semiconductor supply chain',
 a:'Simulate an Indian company exporting manufactured products to the UAE: pricing, logistics, currency exposure, documentation and profitability.',
 m:[lnk('World Trade Organization','https://www.wto.org','Rules, disputes and trade statistics'),lnk('World Bank WITS','https://wits.worldbank.org','Tariff and trade-flow data by country and product'),lnk('UNCTAD','https://unctad.org','Trade, investment and value-chain research'),lnk('DGFT — Foreign Trade Policy','https://www.dgft.gov.in','Indian export-import procedures and schemes'),lnk('Department of Commerce','https://commerce.gov.in','India\'s FTAs and trade data'),lnk('ICC — Incoterms','https://iccwbo.org','Incoterms 2020 and documentary credit rules'),lnk('ECGC','https://www.ecgc.in','Indian export credit insurance')]},
{n:'Marketing, Sales & Consumer Psychology',why:'Why people buy, how brands create value and how businesses persuade.',p:'Strategist',
 g:[['Marketing','Market research;Segmentation, targeting and positioning;Brand positioning;Pricing psychology;Digital marketing;Growth marketing;Product-market fit;Customer acquisition cost;Lifetime value;Marketing attribution;Consumer behaviour;Neuromarketing and behavioural economics'],
  ['Sales','Prospecting;Lead generation;Sales funnels;Consultative selling;Negotiation;Objection handling;Enterprise sales;Relationship management;B2B and B2C sales;Sales psychology'],
  ['Psychology','Cognitive biases;Loss aversion;Anchoring;Social proof;Scarcity;Reciprocity;Status signalling;Choice architecture;Framing effects;Decision fatigue;Emotional purchasing;Habit formation']],
 c:'Coca-Cola — brand positioning;Apple — premium pricing and ecosystem;Nike — identity-based marketing;IKEA — consumer psychology and pricing;Amul — distribution and brand trust',
 a:'Reverse-engineer the marketing strategy of a major brand: how it attracts attention, creates desire, builds trust and converts customers.',
 m:[lnk('Wharton — Introduction to Marketing','https://www.coursera.org/learn/wharton-marketing','Branding, customer centricity, go-to-market (audit free)'),lnk('Harvard Business Review — Marketing','https://hbr.org/topic/subject/marketing','Practitioner articles'),lnk('Amul','https://amul.com','Cooperative model and distribution for the case')]},
{n:'Human Behaviour, Psychology & Leadership',why:'Not a soft-skills subject — a decision-making subject.',p:'Strategist',
 g:[['Topics','Evolutionary psychology;Social psychology;Cognitive psychology;Behavioural economics;Personality and motivation;Group dynamics;Organisational psychology;Leadership styles;Negotiation psychology;Conflict resolution;Power dynamics;Incentives and human behaviour;Decision-making under uncertainty;Persuasion and influence;Ethics and organisational culture']],
 c:'',a:'Analyse the decision-making failures behind a corporate scandal or failed acquisition.',
 note:'Separate scientifically supported behavioural findings from popular claims about micro-expressions, body language and reading people — the latter are often oversold.',
 m:[lnk('Yale PSYC 110 Introduction to Psychology','https://oyc.yale.edu/psychology/psyc-110','Paul Bloom\'s full course'),lnk('Yale ECON 159 Game Theory','https://oyc.yale.edu/economics/econ-159','Strategic interaction and incentives'),lnk('Sapolsky — Human Behavioral Biology','https://www.youtube.com/results?search_query=sapolsky+human+behavioral+biology','Stanford lecture series'),lnk('Harvard Program on Negotiation','https://www.pon.harvard.edu','Free negotiation articles and research')]},
{n:'Strategic History: Kings, Empires & the Art of Power',why:'Rulers studied as strategic decision-makers.',p:'Geopolitical',
 g:[['Rulers','Chandragupta Maurya — state formation, institutional control, intelligence networks, military organisation;Ashoka — governance, legitimacy, public welfare, moral authority;Akbar — administrative centralisation, taxation, alliances, religious policy, integration;Napoleon Bonaparte — military strategy, logistics, meritocracy, reforms, dangers of overexpansion;Genghis Khan — organisational discipline, intelligence, mobility, merit-based leadership;Elizabeth I — diplomacy, maritime power, legitimacy, strategic alliances;Augustus Caesar — institutional consolidation, stability, taxation, imperial administration;Emperor Meiji — modernisation, industrialisation, institutional reform, technology adoption'],
  ['Additional strategists','Sun Tzu;Hannibal;Julius Caesar;Saladin;Frederick the Great;Suleiman the Magnificent;Otto von Bismarck'],
  ['For each ruler, answer','What was the strategic problem?;What resources and constraints did they face?;What decisions did they make?;What were the short- and long-term consequences?;What lessons can modern businesses, investors and governments extract?']],
 c:'',a:'',note:'Do not assume military success equals good governance. History is full of rulers who won battles and destroyed the systems they were supposed to protect.',
 m:[lnk('The Art of War (MIT Classics Archive)','https://classics.mit.edu/Tzu/artwar.html','Full Giles translation'),lnk('The History of Rome podcast','https://thehistoryofrome.typepad.com','Mike Duncan, from founding to fall'),lnk('Hardcore History','https://www.dancarlin.com','Long-form episodes incl. the Mongols'),lnk('Encyclopaedia Britannica','https://www.britannica.com','Reliable biographies of every ruler listed')]},
{n:'Indian Strategic Thought: Arthashastra & Bhagavad Gita',why:'A dedicated intellectual foundation, read in historical context.',p:'Geopolitical',
 g:[['Arthashastra — statecraft and economics','Saptanga — seven elements of a functioning state;Mandala — foreign relations and strategic alliances;Shadgunya — six approaches to foreign policy;Upayas — four methods of diplomacy;Danda — authority, enforcement and deterrence;Kosha — treasury and financial strength;Durg — security and infrastructure;Amatya — administration and governance;Intelligence — information networks and state security;Trade and taxation — revenue, markets and economic regulation'],
  ['Bhagavad Gita — leadership and decision-making','Karma Yoga — focus on action and responsibility;Dharma — duties and ethical obligations;Nishkama Karma — avoid attachment to outcomes;Sthitaprajna — mental stability under pressure;Buddhi Yoga — disciplined judgment;Self-control — managing impulses and reactions;Gunas — understanding behavioural tendencies;Detachment — decisions without emotional overdependence']],
 c:'',a:'Case exercise: a business leader must choose between short-term profits and long-term organisational integrity. Analyse the decision through the Gita\'s ethical framework.',
 note:'Applications: corporate intelligence, competitive strategy, international relations, government policy and risk assessment. Study the Gita philosophically rather than as motivational quotations.',
 m:[lnk('Gita Supersite, IIT Kanpur','https://www.gitasupersite.iitk.ac.in','Sanskrit text with several scholarly translations side by side'),lnk('Arthashastra — Shamasastry translation','https://archive.org/search?query=arthashastra+shamasastry','Public-domain 1915 translation')]},
{n:'The 48 Laws of Power, Strategy & Political Psychology',why:'Understand power — and learn to recognise manipulation, not just practise it.',p:'Strategist',
 g:[['Themes','Reputation and credibility;Strategic communication;Information asymmetry;Institutional influence;Negotiation and leverage;Coalition building;Incentives and loyalty;Timing and patience;Conflict management;Perception and authority;Political survival;Strategic restraint'],
  ['For each law, examine','What does the law claim?;Which historical example supports it?;Which example contradicts it?;What does modern psychology say?;When would applying it be unethical or counterproductive?']],
 c:'',a:'',note:'Treat the laws as hypotheses about human behaviour, not universal scientific laws.',
 m:[lnk('The Prince (Project Gutenberg)','https://www.gutenberg.org/ebooks/1232','Machiavelli, free full text')]}
];
SCHOOLS.forEach((s,i)=>{s.id=i+1;s.items=[];s.g.forEach(([h,str],gi)=>{s.items.push(...L(str).map((t,ti)=>({id:`s${i+1}-${gi}-${ti}`,t})))})});

/* ---------- study content per school: k = key ideas, f = formulas, q = self-test, r = further reading, m = extra material ---------- */
const STUDY={
1:{k:[['Five forces','Industry profitability is set by rivalry, threat of entry, substitutes, buyer power and supplier power — not by demand growth. Airlines grow yet earn little because all five forces are hostile.'],
['Value chain','A firm is a set of primary activities (inbound logistics, operations, outbound, marketing, service) and support activities. Advantage comes from performing them differently or more cheaply than rivals.'],
['Generic strategies','Cost leadership, differentiation or focus. A firm trying to be everything to everyone ends up "stuck in the middle".'],
['Rumelt\'s kernel','Good strategy has three parts: a diagnosis of the critical challenge, a guiding policy, and coherent actions. Goals, slogans and wish lists are not strategy.'],
['Moats (7 Powers)','Durable advantage comes from scale economies, network effects, counter-positioning, switching costs, branding, cornered resources and process power.'],
['Lean / Toyota Production System','Just-in-time flow, jidoka (stop the line on a defect), kaizen (continuous improvement) and elimination of waste (muda).'],
['Agency problem','Managers may act in their own interest rather than shareholders\'. Boards, independent directors, audit committees and incentive design mitigate it — in India under the Companies Act 2013 and SEBI LODR rules.'],
['Conglomerate economics','A group can run an internal capital market (Reliance, Tata). Investors often apply a "conglomerate discount" for complexity and capital-misallocation risk unless allocation is demonstrably superior.']],
f:'',
q:[['Why can a fast-growing industry still be unprofitable?','Profitability depends on industry structure. High rivalry, low switching costs and powerful suppliers (e.g. airlines: aircraft makers, fuel, labour) let growth be competed away.'],
['What separates a goal from a strategy?','A goal is a desired outcome. A strategy diagnoses the obstacle in the way, sets a guiding policy to overcome it and commits to coherent actions.'],
['What is jidoka and why does it matter?','"Automation with a human touch": any worker or machine stops production when a defect appears, so problems are fixed at the source instead of being passed downstream.'],
['Why might Reliance or Tata trade at a discount to the sum of their parts?','Complexity, opaque cross-subsidies, related-party risk and uncertainty about how cash will be redeployed. The discount narrows when segments are listed separately or capital allocation is transparent.']],
r:'7 Powers — Hamilton Helmer;The Toyota Way — Jeffrey Liker;The Outsiders — William Thorndike;Zero to One — Peter Thiel',
m:[lnk('What Is Strategy?','https://hbr.org/1996/11/what-is-strategy','Porter, HBR 1996 — operational effectiveness is not strategy'),lnk('Aggregation Theory','https://stratechery.com/aggregation-theory/','Ben Thompson on platform power'),lnk('Acquired podcast','https://www.acquired.fm','Deep company histories: TSMC, Nvidia, Costco and more'),lnk('Paul Graham essays','https://paulgraham.com/articles.html','Startups, growth and founders'),lnk('Toyota Production System','https://global.toyota/en/company/vision-and-philosophy/production-system/','Toyota\'s own explanation'),lnk('Ministry of Corporate Affairs','https://www.mca.gov.in','Companies Act, company filings')]},

2:{k:[['Enterprise vs equity value','Enterprise value is the value of the operating business to all capital providers. Equity value = EV − net debt (− minorities − preference shares).'],
['Free cash flow to the firm','Cash the business generates after tax, reinvestment and working capital — the cash flow discounted at WACC in a DCF.'],
['Cost of capital','WACC blends the cost of equity (from CAPM) and the after-tax cost of debt, weighted at market values. It is the hurdle every project must clear.'],
['Terminal value','Usually 60–80% of a DCF. Small changes in growth or WACC move value enormously — always run sensitivities.'],
['LBO value creation','Three levers: EBITDA growth, multiple expansion and debt paydown (deleveraging). Good deals rely mostly on the first.'],
['Fund economics','"2 and 20": ~2% management fee and 20% carried interest above an ~8% hurdle. DPI measures cash returned; TVPI adds unrealised NAV.'],
['Duration','The sensitivity of a bond\'s price to yield. Higher duration = more interest-rate risk.'],
['VaR and CVaR','VaR is the loss not exceeded at a given confidence over a horizon. CVaR (expected shortfall) is the average loss beyond VaR — it sees the tail.']],
f:'EV = Equity value + Debt − Cash (+ minorities + preference)\nFCFF = EBIT × (1 − t) + D&A − Capex − ΔNWC\nWACC = E/(D+E) × Re + D/(D+E) × Rd × (1 − t)\nRe = Rf + β × ERP          (CAPM)\nTerminal value = FCF(n+1) / (WACC − g)\nMOIC = Exit equity / Entry equity\nIRR ≈ MOIC^(1/years) − 1\nDPI = Distributions / Paid-in     TVPI = (Distributions + NAV) / Paid-in\nΔPrice ≈ − Modified duration × Δyield\nPut–call parity: C − P = S − K·e^(−rT)',
q:[['A deal returns 2.0× MOIC over 5 years. Roughly what IRR?','2^(1/5) − 1 ≈ 14.9%.'],
['Equity value ₹800 cr, debt ₹300 cr, cash ₹100 cr. Enterprise value?','800 + 300 − 100 = ₹1,000 cr.'],
['A bond has modified duration 6. Yields rise 50 bp. Price change?','About −6 × 0.5% = −3%.'],
['Why is TVPI above DPI early in a fund\'s life?','Most value is still unrealised NAV in portfolio companies; DPI counts only cash actually returned to LPs.'],
['Why is a DCF so sensitive to the terminal value?','It is most of the value, and it divides by (WACC − g): when the two are close, small input changes swing the result.']],
r:'The Little Book of Valuation — Aswath Damodaran;Options, Futures and Other Derivatives — John Hull;Venture Deals — Feld and Mendelson;Mastering Private Equity — Zeisberger, Prahl and White;Barbarians at the Gate — Burrough and Helyar',
m:[lnk('Zerodha Varsity','https://zerodha.com/varsity/','Free Indian-market modules: statements, valuation, options, risk'),lnk('Damodaran on YouTube','https://www.youtube.com/@AswathDamodaranonValuation','Full semester lectures on valuation and corporate finance'),lnk('Musings on Markets','https://aswathdamodaran.blogspot.com','Damodaran\'s live valuations of real companies'),lnk('Yale ECON 251 Financial Theory','https://oyc.yale.edu/economics/econ-251','Geanakoplos on leverage, bonds and the leverage cycle'),lnk('Khan Academy — Finance and capital markets','https://www.khanacademy.org/economics-finance-domain/core-finance','Accounting, bonds, options basics'),lnk('Wall Street Prep knowledge base','https://www.wallstreetprep.com/knowledge/','Modelling, LBO and M&A explainers'),lnk('Y Combinator documents','https://www.ycombinator.com/documents','SAFE templates and term-sheet basics'),lnk('SEBI investor portal','https://investor.sebi.gov.in','Indian market rules for investors')]},

3:{k:[['Elasticity','The % change in quantity for a 1% change in price. Inelastic goods (fuel, salt) give producers pricing power.'],
['Credit creation','Commercial banks create deposits when they lend. Lending is limited by capital, regulation, borrower demand and the central bank\'s policy rate.'],
['Real interest rates','Nominal rate minus expected inflation. Real rates, not nominal ones, drive investment and asset valuations.'],
['Inflation targeting in India','Since 2016 the RBI\'s Monetary Policy Committee targets CPI inflation of 4% within a 2–6% band.'],
['The impossible trinity','A country cannot have a fixed exchange rate, free capital flows and independent monetary policy at once — it must choose two.'],
['Phillips curve','A short-run trade-off between inflation and unemployment that shifts when inflation expectations change, as the 1970s showed.'],
['Balance-sheet recession','After a bubble, firms and households pay down debt instead of borrowing, so rate cuts lose traction — Japan after 1990.'],
['Sovereign risk','Debt sustainability depends on the gap between interest rates and growth (r − g), the primary balance and the currency the debt is in.']],
f:'Elasticity = %ΔQ / %ΔP\nMV = PY            (quantity theory of money)\ni ≈ r + π          (Fisher equation)\nTaylor rule: i = r* + π + 0.5(π − π*) + 0.5(output gap)\nGDP = C + I + G + (X − M)\nDebt dynamics: Δ(debt/GDP) ≈ (r − g) × debt/GDP − primary balance/GDP',
q:[['Inflation is 6% and the policy rate is 6.5%. What is the real rate?','About 0.5%.'],
['Why was Thailand at the centre of the 1997 Asian crisis?','A pegged baht encouraged heavy short-term dollar borrowing. When capital fled, the peg broke, the baht collapsed and dollar debts became unpayable.'],
['What triggered India\'s 1991 crisis?','A balance-of-payments crisis: fiscal deficits, the Gulf War oil shock and reserves worth only about three weeks of imports. The response was devaluation, delicensing and trade opening.'],
['How does China live with the impossible trinity?','It keeps a managed exchange rate and its own monetary policy, so it restricts capital flows.']],
r:'This Time Is Different — Reinhart and Rogoff;Lords of Finance — Liaquat Ahamed;Backstage: The Story behind India\'s High Growth Years — Montek Singh Ahluwalia;Macroeconomics — N. Gregory Mankiw',
m:[lnk('Marginal Revolution University','https://mru.org','Short, clear micro and macro videos'),lnk('CORE Econ — The Economy','https://www.core-econ.org','Free modern economics textbook'),lnk('Khan Academy — Microeconomics','https://www.khanacademy.org/economics-finance-domain/microeconomics','Supply, demand, market structures'),lnk('RBI database (DBIE)','https://data.rbi.org.in','Indian macro and banking data'),lnk('Economic Survey of India','https://www.indiabudget.gov.in/economicsurvey/','The government\'s annual review of the economy'),lnk('Federal Reserve History','https://www.federalreservehistory.org','Essays on crises and policy episodes'),lnk('Bank for International Settlements','https://www.bis.org','Research on global credit and banking')]},

4:{k:[['Transformers','Attention lets every token weigh every other token. LLMs are transformers trained to predict the next token at vast scale.'],
['RAG','Retrieval-augmented generation fetches relevant documents and places them in the prompt, so answers are grounded in sources you control and can cite.'],
['Agents','An LLM running in a loop with tools: plan, act, observe, repeat. Reliability falls as steps compound, so evaluation and permissions matter.'],
['Overfitting','A model that memorises training data generalises badly. Hold-out tests, regularisation and cross-validation guard against it.'],
['AI economics','Inference costs per token keep falling; value shifts toward proprietary data, distribution and integration into workflows.'],
['Build vs buy','Build where AI is the core differentiator and data is proprietary; buy or use APIs where the capability is a commodity.'],
['Regulation','The EU AI Act sorts systems by risk tier; India\'s Digital Personal Data Protection Act 2023 governs personal data.']],
f:'',
q:[['Why prefer RAG over fine-tuning to answer questions from annual reports?','Facts change, answers need citations, and updating an index is cheap. Fine-tuning changes behaviour and style more reliably than it adds facts.'],
['What is data leakage?','Information from the future or the target slipping into training features, producing backtests that look far better than live results.'],
['What limits AI agents in production?','Errors compound across steps, evaluation is hard, cost and latency add up, and tool access raises security and permission risks.'],
['How would you estimate the ROI of AI in a traditional business?','Baseline the task cost and error rate, estimate automation share and quality change, subtract implementation, inference and change-management costs, then test on a pilot.']],
r:'Co-Intelligence — Ethan Mollick;Power and Prediction — Agrawal, Gans and Goldfarb;Chip War — Chris Miller;Deep Learning — Goodfellow, Bengio and Courville',
m:[lnk('The Illustrated Transformer','https://jalammar.github.io/illustrated-transformer/','Jay Alammar\'s visual guide'),lnk('Building effective agents','https://www.anthropic.com/engineering/building-effective-agents','Practical agent design patterns'),lnk('AI for Everyone','https://www.coursera.org/learn/ai-for-everyone','Andrew Ng on AI strategy for business (audit free)'),lnk('DeepLearning.AI short courses','https://www.deeplearning.ai/short-courses/','RAG, agents, evaluation'),lnk('Google ML Crash Course','https://developers.google.com/machine-learning/crash-course','Fundamentals with exercises'),lnk('Deep Learning book (free online)','https://www.deeplearningbook.org','The standard textbook'),lnk('Epoch AI','https://epoch.ai','Data on compute, costs and AI trends'),lnk('IndiaAI','https://indiaai.gov.in','India\'s national AI programme')]},

5:{k:[['Mean-variance optimisation','Choose weights to minimise portfolio variance for a target return. The set of best portfolios is the efficient frontier.'],
['CAPM','Expected return rises only with systematic risk (beta). Idiosyncratic risk can be diversified away and is not rewarded.'],
['Geometric Brownian motion','The standard model of a stock price: constant drift plus random shocks scaled by volatility.'],
['Itô\'s lemma','The chain rule for random processes. Because (dW)² = dt, a second-order term survives — the source of the ½σ² term.'],
['GARCH','Volatility clusters: big moves follow big moves. GARCH(1,1) models today\'s variance from yesterday\'s shock and variance.'],
['Hidden Markov regimes','Markets switch between unobserved states (calm, stressed) with a transition matrix; returns differ by state.'],
['Cointegration','Two non-stationary prices whose spread is stationary — the basis of pairs trading.'],
['Backtest hygiene','Avoid look-ahead and survivorship bias, include costs, and correct for how many strategies you tried.']],
f:'Sharpe = (Rp − Rf) / σp\nPortfolio variance = wᵀ Σ w\nCAPM: E[R] = Rf + β (E[Rm] − Rf)\nGBM: dS = μ S dt + σ S dW\nItô: df = (∂f/∂t + μS ∂f/∂S + ½σ²S² ∂²f/∂S²) dt + σS ∂f/∂S dW\nBlack–Scholes call: C = S·N(d1) − K·e^(−rT)·N(d2)\n   d1 = [ln(S/K) + (r + σ²/2)T] / (σ√T),  d2 = d1 − σ√T\nGARCH(1,1): σ²ₜ = ω + α ε²ₜ₋₁ + β σ²ₜ₋₁\nCVaRα = E[ loss | loss ≥ VaRα ]',
q:[['Where does the ½σ² term in Itô\'s lemma come from?','Quadratic variation: (dW)² = dt, so the second-order Taylor term does not vanish as it would in ordinary calculus.'],
['In GARCH(1,1), what does α + β close to 1 tell you?','Volatility shocks are highly persistent and decay slowly.'],
['Why use CVaR rather than VaR as an optimisation constraint?','CVaR is coherent (sub-additive), captures tail severity, and is convex — it can be solved as a linear programme (Rockafellar–Uryasev).'],
['You tested 20 strategies and the best has a Sharpe of 1.0. What worries you?','Multiple testing: the best of many random strategies looks good by chance. Use out-of-sample data and a deflated Sharpe ratio.']],
r:'Stochastic Calculus for Finance II — Steven Shreve;Advances in Financial Machine Learning — Marcos López de Prado;Analysis of Financial Time Series — Ruey Tsay;Active Portfolio Management — Grinold and Kahn',
m:[lnk('MIT 18.05 Probability and Statistics','https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2014/','Problem sets with solutions'),lnk('MIT 18.650 Statistics for Applications','https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/','Rigorous inference and regression'),lnk('An Introduction to Statistical Learning','https://www.statlearning.com','Free book with Python labs'),lnk('Forecasting: Principles and Practice','https://otexts.com/fpp3/','Hyndman\'s free time-series book'),lnk('Convex Optimization (Boyd)','https://web.stanford.edu/~boyd/cvxbook/','Free book for portfolio optimisation'),lnk('QuantEcon','https://quantecon.org','Python lectures on economic and financial models'),lnk('statsmodels','https://www.statsmodels.org','Regression, ARIMA, cointegration tests'),lnk('Khan Academy — Statistics and probability','https://www.khanacademy.org/math/statistics-probability','Refresher')]},

6:{k:[['Three lenses','Realism: states seek security in an anarchic system. Liberalism: trade and institutions restrain conflict. Constructivism: identities and norms shape interests.'],
['Geography as constraint','Rivers, mountains, coastlines and chokepoints shape what states can do — Hormuz, Malacca, Bab el-Mandeb and the Taiwan Strait matter to every portfolio.'],
['Weaponised interdependence','Control over networks — the dollar system, SWIFT, chip tools, shipping insurance — gives leverage. Export controls on advanced chips are a live example.'],
['Energy security','Oil and gas prices respond to supply disruption, OPEC+ quotas, sanctions and shipping risk; importers like India hedge with diversified suppliers.'],
['India\'s strategic autonomy','Multi-alignment: working with the Quad while staying in BRICS and the SCO, and buying energy where it is cheapest.'],
['Pricing geopolitical risk','Model scenarios with probabilities and their effects on revenue, costs, supply and financing, rather than adding an arbitrary premium to the discount rate.']],
f:'Scenario-weighted value = Σ (probability × value in scenario)\nCountry risk premium ≈ sovereign default spread × (σ equity / σ bond)   (Damodaran)',
q:[['How did Red Sea attacks affect trade?','Many ships rerouted around the Cape of Good Hope, adding roughly 10–14 days, raising freight and insurance costs and tying up container capacity.'],
['Why does Taiwan matter to equity markets everywhere?','It produces the large majority of leading-edge chips (TSMC); disruption would hit every industry that uses advanced semiconductors.'],
['Give an example of weaponised interdependence.','US export controls on advanced chips and chip-making equipment to China, exploiting control over a critical node in the supply chain.'],
['How should geopolitical risk enter a valuation?','Through explicit scenarios and probability-weighted cash flows; a country risk premium belongs in the discount rate only for sovereign-linked risk.']],
r:'Why Nations Fail — Acemoglu and Robinson;The India Way — S. Jaishankar;Destined for War — Graham Allison;The Grand Chessboard — Zbigniew Brzezinski',
m:[lnk('Geopolitical Risk Index','https://www.matteoiacoviello.com/gpr.htm','Caldara–Iacoviello data for quantitative risk modelling'),lnk('CSIS','https://www.csis.org','US strategic and economic security analysis'),lnk('Chatham House','https://www.chathamhouse.org','Global affairs research'),lnk('Gateway House','https://www.gatewayhouse.in','Indian geoeconomics think tank'),lnk('Lowy Institute','https://www.lowyinstitute.org','Indo-Pacific analysis and Asia Power Index'),lnk('Energy Institute Statistical Review','https://www.energyinst.org/statistical-review','Global energy data'),lnk('USGS Mineral Commodity Summaries','https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries','Critical-mineral supply data'),lnk('Brookings','https://www.brookings.edu','Foreign policy and economics')]},

7:{k:[['Comparative advantage','Countries gain from trade by specialising where their opportunity cost is lowest — even if another country is better at everything.'],
['Balance of payments','The current account and the capital/financial account (plus reserve changes) must sum to zero: a deficit on one is financed by the other.'],
['Incoterms 2020','Eleven rules that fix who pays for and bears the risk of each leg. EXW puts most on the buyer, DDP most on the seller; FOB and CIF are for sea freight.'],
['Letters of credit','The buyer\'s bank promises payment against documents that comply with the credit (UCP 600). Banks deal in documents, not goods.'],
['FX hedging','A forward locks a rate; an option protects the downside for a premium; natural hedges match currency of costs and revenues.'],
['Landed cost','The true cost of an import: product price + freight + insurance + duties + clearance and handling.'],
['Transfer pricing','Transactions between related companies across borders must be priced at arm\'s length.']],
f:'Current account + Capital & financial account + Δ reserves = 0\nLanded cost = FOB + freight + insurance + customs duty + clearing\nForward rate ≈ Spot × (1 + i_domestic) / (1 + i_foreign)',
q:[['Under CIF, who bears risk while goods cross the ocean?','The buyer. Risk passes once goods are on board at the port of shipment, even though the seller pays freight and insurance.'],
['Why use a letter of credit with a new UAE buyer?','It replaces the buyer\'s credit risk with a bank\'s, provided the exporter presents compliant documents.'],
['An exporter will receive $100,000 in 90 days. How can they hedge?','Sell dollars forward for 90 days, or buy a dollar put option to keep upside at the cost of a premium.'],
['Why must a current-account deficit be matched by a capital-account surplus?','It is an accounting identity: buying more abroad than you sell must be paid for by borrowing, selling assets or drawing reserves.']],
r:'The Box — Marc Levinson;International Economics — Krugman, Obstfeld and Melitz;Trade Wars Are Class Wars — Klein and Pettis',
m:[lnk('Understanding the WTO','https://www.wto.org/english/thewto_e/whatis_e/tif_e/tif_e.htm','Free primer on trade rules'),lnk('Observatory of Economic Complexity','https://oec.world','Visual trade data by country and product'),lnk('Indian Trade Portal','https://www.indiantradeportal.in','Tariffs and requirements in export markets'),lnk('CBIC — Indian customs','https://www.cbic.gov.in','Customs duties and procedures'),lnk('RBI master directions','https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx','FEMA rules on exports, imports and hedging'),lnk('Letter of credit explained','https://www.investopedia.com/terms/l/letterofcredit.asp','How LCs work step by step')]},

8:{k:[['Segmentation, targeting, positioning','Divide the market, choose who to serve, and own a clear place in their mind against alternatives.'],
['Unit economics','Lifetime value against customer acquisition cost decides whether growth creates or destroys value.'],
['Mental and physical availability','Brands grow by being easy to think of and easy to buy for many light buyers (Byron Sharp).'],
['Pricing psychology','Anchors, decoys, charm prices and bundles change perceived value without changing the product.'],
['Jobs to be done','Customers "hire" products to make progress in a situation; compete on the job, not the category.'],
['Consultative selling','SPIN: ask about Situation, Problem, Implication and Need-payoff before pitching.'],
['Funnel metrics','Awareness → consideration → purchase → loyalty. Measure conversion at each step to find the real bottleneck.']],
f:'LTV = ARPU × gross margin ÷ churn rate\nLTV : CAC ≥ 3 : 1   (common rule of thumb)\nCAC payback (months) = CAC ÷ (monthly ARPU × gross margin)',
q:[['ARPU ₹500 a month, gross margin 60%, monthly churn 5%. LTV?','500 × 0.6 ÷ 0.05 = ₹6,000.'],
['What is the decoy effect?','Adding an option that is clearly worse than a target option makes the target look better — e.g. a print-only subscription priced the same as print + digital.'],
['How did Amul build trust and reach?','Farmer-owned cooperatives, a three-tier procurement model, a vast cold-chain distribution network, and decades of consistent advertising.'],
['What job does IKEA do for a young professional?','Furnish a first home quickly and affordably with a decent look — self-assembly is the trade-off they accept.']],
r:'How Brands Grow — Byron Sharp;Positioning — Ries and Trout;Alchemy — Rory Sutherland;SPIN Selling — Neil Rackham;Never Split the Difference — Chris Voss',
m:[lnk('HubSpot Academy','https://academy.hubspot.com','Free courses on inbound marketing and sales'),lnk('Google Skillshop','https://skillshop.withgoogle.com','Search, display and analytics training'),lnk('Think with Google','https://www.thinkwithgoogle.com','Consumer research and case studies'),lnk('The Decision Lab — biases','https://thedecisionlab.com/biases','Cognitive biases explained with examples'),lnk('Seth Godin\'s blog','https://seths.blog','Daily notes on marketing')]},

9:{k:[['System 1 and System 2','Fast, intuitive judgment versus slow, deliberate reasoning. Most errors come from System 1 answering an easier question.'],
['Prospect theory','People judge outcomes as gains or losses from a reference point; losses hurt roughly twice as much as equal gains.'],
['Incentives and Goodhart\'s law','When a measure becomes a target, it stops being a good measure — Wells Fargo\'s fake accounts followed aggressive sales targets.'],
['Group decision failures','Groupthink and authority bias silence dissent. Use pre-mortems, devil\'s advocates and independent estimates.'],
['Negotiation basics','Know your BATNA, estimate theirs, find the zone of possible agreement (ZOPA), and anchor thoughtfully.'],
['Psychological safety','Teams learn faster when people can admit mistakes without fear (Amy Edmondson).'],
['Evidence quality','Many popular findings — power posing, ego depletion — failed to replicate. Prefer large, pre-registered and replicated studies.']],
f:'',
q:[['What is a BATNA and why does it matter?','Your Best Alternative To a Negotiated Agreement. It sets your walk-away point and is your main source of bargaining power.'],
['How does a pre-mortem work?','Before deciding, imagine the project has failed and write down why. It legitimises dissent and surfaces risks early.'],
['Give a corporate example of Goodhart\'s law.','Wells Fargo staff opened millions of unauthorised accounts to hit cross-selling targets.'],
['Name two popular findings that failed to replicate.','Hormonal effects of power posing; ego depletion as originally described.']],
r:'Thinking in Bets — Annie Duke;Getting to Yes — Fisher and Ury;Behave — Robert Sapolsky;The Fearless Organization — Amy Edmondson;Poor Charlie\'s Almanack — Charlie Munger',
m:[lnk('Kahneman\'s Nobel lecture','https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/lecture/','Maps of bounded rationality'),lnk('Thaler — Nobel facts','https://www.nobelprize.org/prizes/economic-sciences/2017/thaler/facts/','Nudges and mental accounting'),lnk('Farnam Street mental models','https://fs.blog/mental-models/','A library of decision-making models'),lnk('Stanford GSB Insights','https://www.gsb.stanford.edu/insights','Leadership and organisational research'),lnk('Replication crisis overview','https://en.wikipedia.org/wiki/Replication_crisis','Which findings to trust')]},

10:{k:[['Chandragupta Maurya','With Chanakya, overthrew the Nanda dynasty around 321 BCE and built a centralised state with spies, salaried officials and a standing army; a treaty with Seleucus traded territory for war elephants.'],
['Ashoka','After the bloody Kalinga war (about 261 BCE) he turned to dhamma, using edicts on pillars and rocks to build legitimacy through welfare and moral authority.'],
['Akbar','The mansabdari system ranked nobles by pay and troops, non-hereditary and rotated; Todar Mal\'s revenue survey (zabt) stabilised taxation; Rajput alliances widened the coalition.'],
['Napoleon','The corps system and the Civil Code were enduring innovations; the Continental System and the 1812 invasion of Russia show overreach.'],
['Genghis Khan','Decimal army units, promotion by merit, and the yam relay network gave speed of information and command across an empire.'],
['Elizabeth I','Balanced religious factions, used privateers and diplomacy, and survived the Armada of 1588 with a smaller state.'],
['Augustus','Turned a republic in civil war into the principate: a professional army, a military treasury, census-based taxation and preserved republican forms.'],
['Emperor Meiji','After 1868 Japan sent the Iwakura Mission to study the West, abolished feudal domains (1871) and industrialised rapidly.']],
f:'',
q:[['Why did Napoleon\'s Continental System backfire?','Enforcing a blockade of Britain across Europe forced him into Portugal and Spain and into war with Russia when it defected — overextension.'],
['What did the Mongol yam provide?','Fast relay communication across the empire: intelligence, orders and trade moved quickly, enabling central control at huge distances.'],
['How did Akbar\'s mansabdari align incentives?','Ranks tied pay to troops supplied, were not hereditary and were rotated, so nobles depended on the emperor rather than local power bases.'],
['What business lesson does the Meiji era offer?','Systematically study the best practitioners, then adapt institutions to local conditions instead of copying blindly.']],
r:'The Anarchy — William Dalrymple;Napoleon the Great — Andrew Roberts;Genghis Khan and the Making of the Modern World — Jack Weatherford;Ashoka: The Search for India\'s Lost Emperor — Charles Allen;SPQR — Mary Beard',
m:[lnk('Yale HIST 202 European Civilization, 1648–1945','https://oyc.yale.edu/history/hist-202','Merriman\'s lectures incl. Napoleon and Bismarck'),lnk('Fall of Civilizations podcast','https://fallofcivilizationspodcast.com','How empires collapse'),lnk('World History Encyclopedia','https://www.worldhistory.org','Reliable articles on every ruler listed'),lnk('Edicts of Ashoka','https://en.wikipedia.org/wiki/Edicts_of_Ashoka','Texts and locations of the edicts'),lnk('Plutarch on Project Gutenberg','https://www.gutenberg.org/ebooks/search/?query=plutarch','Lives of Caesar, Alexander and others')]},

11:{k:[['Saptanga','The seven limbs of the state: Swami (ruler), Amatya (ministers), Janapada (territory and people), Durga (fort), Kosha (treasury), Danda (army/force), Mitra (ally).'],
['Mandala','Your neighbour is a natural rival; your neighbour\'s neighbour a natural ally. Middle and neutral kings complete the circle.'],
['Shadgunya','Six policies: sandhi (peace), vigraha (hostility), asana (waiting), yana (marching), samshraya (seeking shelter in an alliance), dvaidhibhava (a dual policy).'],
['Four upayas','Sama (conciliation), dana (gifts), bheda (division), danda (force) — escalating means of influence.'],
['Karma Yoga and 2.47','"You have a right to action, not to its fruits": act fully, judge decisions by their quality rather than their outcome.'],
['Sthitaprajna','The person of steady wisdom (2.54–2.72), unmoved by pleasure and pain — composure under pressure.'],
['Gunas','Sattva (clarity), rajas (activity, passion), tamas (inertia) — a lens on behavioural tendencies (chapter 14).']],
f:'',
q:[['Apply Mandala theory to India\'s neighbourhood.','Rivalry with an immediate neighbour pushes India toward partners beyond it — e.g. deepening ties with states on China\'s periphery.'],
['Which upaya fits a price war versus a joint venture?','A price war is danda (force); a joint venture is sama or dana (conciliation, mutual gain). Bheda resembles splitting a rival coalition.'],
['What does Gita 2.47 mean for an investor?','Focus on process and decision quality; a good decision can have a bad outcome, and outcome attachment breeds bias.'],
['How does dvaidhibhava resemble modern Indian foreign policy?','Pursuing cooperation with one power while hedging or competing with it elsewhere — multi-alignment.']],
r:'King, Governance, and Law in Ancient India — Patrick Olivelle;Kautilya: The Arthashastra — L. N. Rangarajan;The Bhagavad Gita — Eknath Easwaran;The Bhagavad Gita: A Biography — Richard H. Davis',
m:[lnk('Holy Bhagavad Gita','https://www.holy-bhagavad-gita.org','Verse-by-verse text with commentary'),lnk('Manohar Parrikar IDSA','https://www.idsa.in','Research on Kautilya and Indian strategic thought')]},

12:{k:[['Laws as hypotheses','Each law is a claim about behaviour that holds in some contexts and fails in others — test it against evidence.'],
['Law 1: Never outshine the master','Insecure superiors punish rivals; secure leaders promote talent. Context decides.'],
['Law 4: Always say less than necessary','Restraint preserves optionality and authority — but over-secrecy destroys trust in teams.'],
['Law 15: Crush your enemy totally','Can end a threat, but humiliation breeds revenge — the Treaty of Versailles is the classic counter-example.'],
['Repeated games','In repeated interactions, reputation and reciprocity (tit-for-tat) beat manipulation; most business is a repeated game.'],
['Information asymmetry','Whoever knows more holds power — Akerlof\'s market for lemons shows how it can also destroy markets.'],
['Recognising manipulation','Watch for false scarcity, divide-and-rule, information withholding and flattery used to create obligation.']],
f:'',
q:[['When does "crush your enemy totally" backfire?','When the enemy survives humiliated (Versailles), when observers judge you, or in repeated games where reputation matters.'],
['Why is reputation a source of power?','Others act on expectations of your future behaviour; a credible reputation lowers the cost of every future deal.'],
['How would you spot divide-and-rule in an organisation?','Information shared selectively, credit assigned unevenly, and private side-deals that stop people comparing notes.'],
['Compare Law 4 with Kautilya on secrecy.','Both value controlling information; Kautilya embeds it in institutions (spies, counsel), Greene in personal conduct.']],
r:'Power: Why Some People Have It and Others Don\'t — Jeffrey Pfeffer;The Evolution of Cooperation — Robert Axelrod;The Dictator\'s Handbook — Bueno de Mesquita and Smith;Diplomacy — Henry Kissinger',
m:[lnk('Thucydides — History of the Peloponnesian War','https://classics.mit.edu/Thucydides/pelopwar.html','The Melian dialogue on power'),lnk('Robert Greene','https://powerseductionandwar.com','The author\'s site and essays'),lnk('Machiavelli on Project Gutenberg','https://www.gutenberg.org/ebooks/search/?query=machiavelli','The Prince and the Discourses on Livy'),lnk('Stanford GSB Insights','https://www.gsb.stanford.edu/insights','Research on organisational power')]}
};
SCHOOLS.forEach(s=>{const x=STUDY[s.id];s.k=x.k;s.f=x.f;s.q=x.q;s.r=L(x.r);s.m=[...s.m,...x.m]});

const MONTHS=[
['Foundations of Business & Economics','Company analysis report'],
['Finance & Investment Management','Equity research report + financial model'],
['Private Equity, M&A & Global Trade','LBO model + M&A investment memo'],
['AI, Data Science & Quantitative Finance','Quantitative investment system'],
['Geopolitics, History & Strategic Power','Geopolitical risk assessment'],
['Marketing, Psychology & Executive Strategy','Integrated investment and strategy report']];
const W=(m,t,i,o)=>({m,t,i:L(i),o});
const WEEKS=[
W(0,'How businesses, money and economic systems actually work','Double-entry bookkeeping and the three financial statements;Supply, demand and elasticity;How money and credit are created;Arthashastra: Saptanga — the seven elements of a state;Gita chapters 2–3: action, duty and judgment','Map how cash flows through one listed Indian company'),
W(0,'Reading financial statements','Ratio analysis and DuPont decomposition;Working capital and the cash conversion cycle;GDP, inflation and the role of the RBI;Classical, scientific and behavioural management','Ratio sheet for three competitors'),
W(0,'Strategy and business models','Porter\'s five forces and the value chain;Rumelt: diagnosis, guiding policy, coherent action;Organisational behaviour: incentives, culture, motivation;Case: Toyota and lean manufacturing','Five-forces analysis of one Indian industry'),
W(0,'Governance, law and the Reliance assignment','Boards, shareholders and corporate law;Reliance segments: revenue engines, costs, moats, risks;Case: Tata Group governance;Month 1 quiz','Company analysis report'),
W(1,'Time value and the cost of capital','Present value, annuities, NPV and IRR;CAPM, beta and the equity risk premium;WACC and capital structure;Case: India 1991 liberalisation','WACC estimate for your Month 1 company'),
W(1,'Financial modelling','Three-statement model build;Revenue and cost drivers, forecasting;Scenario and sensitivity tables;Case: Amazon platform economics','Working three-statement model'),
W(1,'Valuation and equity research','DCF: free cash flow, terminal value;Comparable companies and precedent transactions;Writing an equity research report;Damodaran valuation lectures','DCF + comps valuation'),
W(1,'Markets, fixed income and risk','Bonds, duration and yield curves;Portfolio theory and diversification;VaR, CVaR and stress testing;Cases: 2008 crisis and the Asian Financial Crisis;Mid-term examination 1','Equity research report + financial model'),
W(2,'Investment banking and M&A','The M&A process and deal structures;Accretion/dilution analysis;IPOs, debt and equity issuance;Case: a major Indian acquisition','Accretion/dilution model'),
W(2,'Private equity and venture capital','GP/LP, fees and carried interest;IRR, MOIC, DPI and TVPI;VC valuation, term sheets and cap tables;Cases: Blackstone, KKR, Carlyle','Fund waterfall calculation'),
W(2,'LBO modelling','Sources and uses, entry valuation;Debt tranches and repayment schedules;Operational improvements and exit;Distressed investing and turnarounds','LBO model for an Indian manufacturer'),
W(2,'International trade','Comparative advantage and Heckscher-Ohlin;Balance of payments;Tariffs, FTAs and WTO rules;Incoterms 2020, letters of credit, documentary collections','Trade-flow brief on one Indian export sector'),
W(2,'Trade finance, FX and supply chains','Trade and supply-chain finance;FX risk and hedging with forwards and options;Global value chains and transfer pricing;Cases: China manufacturing, Vietnam exports','LBO model + M&A memo; UAE export simulation'),
W(3,'Statistics and econometrics','Probability theory and inference;Regression and its failure modes;Time series: stationarity, ARIMA, cointegration;Python/SQL data pipeline for market data','Factor regression on Indian stocks'),
W(3,'Machine learning for finance','Supervised and unsupervised learning;Feature engineering and leakage;Backtesting and model validation;MLOps and model monitoring','Validated forecasting model'),
W(3,'Generative AI and agents','Transformers and LLMs;RAG over annual reports and filings;Agents, tool use and orchestration;AI economics and governance','Earnings-call analysis tool'),
W(3,'Stochastic finance and the quant system','Brownian motion and Itô\'s lemma;Black-Scholes, binomial trees, Monte Carlo;GARCH and Hidden Markov regimes;CVaR-constrained optimisation;Mid-term examination 2','Quantitative investment system'),
W(4,'International relations','Realism, liberalism and constructivism;Balance of power;Political geography (Prisoners of Geography);IMF, World Bank, WTO and UN','Country power profile'),
W(4,'Geoeconomics','Energy security and OPEC+;Critical minerals and semiconductors;Sanctions and economic warfare;Cases: Russia-Ukraine energy, Red Sea shipping','Commodity-shock scenario note'),
W(4,'India in the world','India-US and India-China relations;The Indo-Pacific and BRICS;Arthashastra: Mandala, Shadgunya, Upayas;Case: US-China technology competition','Mandala map of India\'s neighbourhood'),
W(4,'Empires and strategists','Chandragupta, Ashoka, Akbar;Augustus, Genghis Khan, Elizabeth I, Napoleon, Meiji;Cases: East India Company, Dutch East India Company;The five-question framework','Two ruler analyses'),
W(4,'Power and geopolitical risk','The 48 Laws, examined critically;Gita: leadership and Sthitaprajna;Geopolitical risk scoring and scenarios;Capital allocation under geopolitical risk','Geopolitical risk assessment'),
W(5,'Consumer psychology and marketing','STP and brand positioning;Pricing psychology, CAC and LTV;Cognitive biases in purchasing;Cases: Coca-Cola, Nike, IKEA, Amul','Brand strategy teardown'),
W(5,'Sales, negotiation and persuasion','Funnels and consultative selling;Enterprise and B2B sales;Negotiation and objection handling;Influence: reciprocity, social proof, scarcity','Negotiation plan for a real deal'),
W(5,'Leadership and executive strategy','Leadership styles and organisational strategy;Entrepreneurship and innovation;Business simulations;Case: WeWork governance failure','Decision-failure analysis of a scandal'),
W(5,'Capstone and final examination','Integrated case studies;Investment committee report on an Indian company;Model defence and critique;Final examination','Integrated investment and strategy report')];
const MSTART=[0,4,8,13,17,22];

const CASES=[
['East India Company','How did a trading corporation acquire political power?','History'],
['Dutch East India Company','How did early joint-stock finance transform commerce?','History'],
['Roman Empire','How do institutions sustain an empire?','History'],
['Mauryan Empire','How do taxation, intelligence and administration create state capacity?','History'],
['Mongol Empire','How do organisation and logistics enable expansion?','History'],
['British Industrial Revolution','How does technology change economic power?','History'],
['2008 financial crisis','How do leverage and incentives create systemic risk?','Economics'],
['Asian Financial Crisis','How do capital flows and pegged currencies unravel?','Economics'],
['Japan\'s lost decades','What happens after an asset bubble meets a banking crisis?','Economics'],
['India\'s 1991 liberalisation','How did a balance-of-payments crisis reshape an economy?','Economics'],
['Global inflation shock 2021–2023','Why did inflation return, and how did central banks respond?','Economics'],
['Berkshire Hathaway','How does disciplined capital allocation compound wealth?','Finance'],
['Blackstone','How does private equity create and capture value?','Finance'],
['KKR','How did the leveraged buyout become an industry?','Finance'],
['Carlyle','How do political networks and PE interact?','Finance'],
['WeWork','How can capital, incentives and governance fail?','Finance'],
['Amazon','How do technology and logistics create competitive advantage?','Business'],
['Reliance Industries','How does a conglomerate allocate capital across industries?','Business'],
['Tata Group','How does a conglomerate manage governance across businesses?','Business'],
['Toyota','How does operational excellence produce long-term advantage?','Business'],
['Apple','How do ecosystems create pricing power?','Business'],
['NVIDIA','How do technological ecosystems create strategic advantages?','Business'],
['US-China tech competition','Who controls the chokepoints in technology?','Geopolitics'],
['Russia-Ukraine and energy markets','How does war reprice energy across a continent?','Geopolitics'],
['Red Sea shipping disruptions','What does a maritime chokepoint cost global trade?','Geopolitics'],
['OPEC+ and oil pricing','How does a cartel manage price and market share?','Geopolitics'],
['India in the Indo-Pacific','What is India\'s strategic leverage at sea?','Geopolitics'],
['Semiconductor supply-chain concentration','What is the risk of one island making the leading-edge chips?','Geopolitics'],
['China\'s manufacturing ecosystem','Why is the cluster so hard to replicate?','Trade'],
['Vietnam\'s export growth','How did Vietnam plug into global value chains?','Trade'],
['Coca-Cola','How does brand positioning endure for a century?','Marketing'],
['Nike','How does identity-based marketing work?','Marketing'],
['IKEA','How do psychology and pricing shape the store?','Marketing'],
['Amul','How do distribution and trust build a cooperative brand?','Marketing']
].map(([n,q,t],i)=>({id:'c'+i,n,q,t}));
const TMPL=['Background and context','Stakeholders and their incentives','Information available at the time','Strategic options','Financial and operational implications','Decision taken','Outcome','What could have been done differently','Lessons applicable today'];

const BOOKS=[
['Finance and investing',[['Investment Valuation','Aswath Damodaran','Company valuation and investment analysis'],['Principles of Corporate Finance','Brealey, Myers and Allen','Corporate finance foundations'],['Valuation','McKinsey & Company','Business valuation and value creation'],['Investment Banking','Rosenbaum and Pearl','Valuation, LBOs and M&A']]],
['Business and strategy',[['Competitive Strategy','Michael Porter','Industry structure and competitive advantage'],['Good Strategy Bad Strategy','Richard Rumelt','Strategic diagnosis and execution']]],
['Economics and geopolitics',[['Prisoners of Geography','Tim Marshall','Geography and geopolitical constraints'],['The World Economy','Angus Maddison','Long-run economic development']]],
['Psychology and influence',[['Thinking, Fast and Slow','Daniel Kahneman','Cognitive biases and judgment'],['Influence','Robert Cialdini','Persuasion and social influence'],['The 48 Laws of Power','Robert Greene','Power, read as hypotheses — School 12']]],
['History and philosophy',[['The Art of War','Sun Tzu','Strategy, information and conflict'],['The Prince','Niccolò Machiavelli','Political power and statecraft'],['Arthashastra','Kautilya — scholarly translation','Statecraft, economics, diplomacy'],['Bhagavad Gita','Scholarly translation','Duty, action and decision-making']]]
];
let bi=0;BOOKS.forEach(g=>g[1].forEach(b=>b.id='b'+(bi++)));
const BST=['Not started','Reading','Finished','Notes written'];

const FREE=[['MIT OpenCourseWare','https://ocw.mit.edu','Mathematics, economics, finance and technology'],['Harvard Online','https://pll.harvard.edu','Business, leadership and management'],['Damodaran Online','https://pages.stern.nyu.edu/~adamodar/','Valuation and corporate finance'],['CFA Institute','https://www.cfainstitute.org','Investment analysis and portfolio management'],['IMF Publications','https://www.imf.org/en/Publications','Macroeconomics and global financial stability'],['World Bank Research','https://www.worldbank.org/en/research','Development and economic research'],['OECD','https://www.oecd.org','Technology, policy and economics'],['NPTEL','https://nptel.ac.in','Indian university-level technical courses'],['Hugging Face Learn','https://huggingface.co/learn','Machine learning and modern AI'],['Kaggle Learn','https://www.kaggle.com/learn','Applied data science']];
const PRIM=[['RBI','https://www.rbi.org.in','Monetary policy, banking data'],['SEBI','https://www.sebi.gov.in','Market regulation, IPO documents'],['NSE India','https://www.nseindia.com','Listings, filings, market data'],['BSE India','https://www.bseindia.com','Corporate announcements, annual reports'],['Ministry of Commerce','https://commerce.gov.in','Trade policy and FTAs'],['IMF','https://www.imf.org','Country reports, outlooks'],['WTO','https://www.wto.org','Trade rules and disputes'],['OECD','https://www.oecd.org','Policy and AI adoption research'],['The Economic Times','https://economictimes.indiatimes.com','Daily Indian business news'],['Substack','https://substack.com','Two articles a day on the week\'s subject']];

const GRADES=[['quiz','Weekly quizzes',10],['writ','Written assignments',15],['model','Financial and quantitative models',20],['case','Business case-study examinations',15],['geo','Geopolitical and historical analysis',10],['mid','Mid-term examinations',10],['cap','Final capstone',20]];
const COMP=L('Understand financial statements and analyse companies independently;Build three-statement financial models and DCF valuations;Build private equity LBO models and calculate fund returns;Understand monetary policy, macroeconomics and global markets;Understand international trade and trade finance;Analyse geopolitical events through economic and financial consequences;Understand modern AI systems and their business applications;Build and validate quantitative financial models;Understand human behaviour, marketing, sales and negotiation;Apply lessons from Arthashastra, Gita and world history critically;Write investment research and strategic decision memos;Build an integrated global investment intelligence platform');
const CAP=[['Global market intelligence','Equities, bonds, commodities, currencies, crypto and indices'],['Indian market research','NSE, BSE, IPOs, company filings and earnings'],['AI financial research','Company reports, earnings calls and news analysis'],['Private equity research','Deal screening, valuation, LBO modelling and investment returns'],['Geopolitical intelligence','Trade restrictions, wars, sanctions, energy security and country risk'],['Quantitative engine','Forecasting, volatility, portfolio optimisation and stress testing'],['Corporate intelligence','Business models, financial health, competitive positioning and M&A'],['Investment committee','Thesis, valuation, risks, scenario analysis and final recommendation']];
const DAILY=[['Core academic lecture',90,'Main subject of the current module'],['Technical learning',60,'Finance, mathematics, AI or data science'],['History, philosophy and strategy',45,'Arthashastra, Gita, historical rulers or power'],['Case study and application',45,'A real company, country or event'],['Current affairs and reading',45,'Economics, markets, AI and geopolitics']];
const ROT=[['Monday','Business and management'],['Tuesday','Finance and private equity'],['Wednesday','Economics and geopolitics'],['Thursday','AI, data science and mathematics'],['Friday','Marketing, psychology and trade'],['Saturday','History, strategy and Indian philosophy'],['Sunday','Revision, research and examination']];
const PERSP=[['The Investor','How do I allocate capital? What makes a company valuable? How do I find opportunities, price risk and generate returns?','PE, VC, equity research, portfolio management, valuation, markets'],['The Business Strategist','How do businesses compete, build advantages, manage people, enter markets and survive crises?','Management, marketing, operations, sales, corporate strategy, entrepreneurship'],['The Geopolitical Strategist','How do nations exercise power? How do wars, alliances, sanctions, resources and trade policy move the global economy?','Geopolitics, international relations, economic history, trade, political economy'],['The Quantitative Thinker','What does the data actually say? Can we measure uncertainty, model outcomes and automate decisions?','AI, ML, statistics, econometrics, optimisation, stochastic calculus, data engineering']];
const PRIO=[['Capital allocation','Know where money should go and why.'],['Strategic intelligence','Understand how power, economics and technology shape the world.'],['Quantitative reasoning','Test an argument with mathematics and data.'],['Human understanding','Know how incentives, psychology and institutions shape decisions.']];
const LESSON=[['Conceptual foundation','From first principles'],['Technical foundation','Maths, formulas, frameworks, models'],['Historical perspective','How it developed, who used it'],['Modern application','Businesses, investors, governments'],['Case study','A real situation'],['Critical thinking','Assumptions and limits'],['Practical assignment','Apply the knowledge'],['Examination','Test without notes']];
const RATIO=[[70,'Permanent foundations','Accounting, mathematics, economics, psychology, history, valuation, strategy'],[20,'Evolving professional knowledge','AI models, regulation, investment practice, technology, trade policy'],[10,'Current events','Markets, politics, IPOs, mergers, breakthroughs']];
const BLOCKS=['Core lecture','Technical learning','History & philosophy','Case study','Current affairs','Sunday review','Assignment / project','Examination'];

/* ---------- state ---------- */
const DEF=()=>({start:'',weeks:{},wn:{},topics:{},cases:{},cn:{},books:{},grades:{},comp:{},cap:{},conf:{},sn:{},qz:{},les:{},cq:{},ln:{},lastC:{},md:{},mi:{},lg:{},lgn:{},nj:{},rv:{},nw:{},newPer:20});
let st=DEF(),log=[],as=[],db=null,P='',LP='',AP='',stab={},loaded=false,mode='',tmr=null;
const LK='gsmba-state',LLK='gsmba-log',LAK='gsmba-assess';
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>ymd(new Date());
const startD=()=>st.start||today();
const progWeek=ds=>Math.floor((pd(ds)-pd(startD()))/864e5/7)+1;
const curWeek=()=>{const w=progWeek(today());return w<1?0:Math.min(w,26)};
const count=o=>Object.values(o).filter(Boolean).length;
const fmtH=m=>(Math.round(m/6)/10).toLocaleString();
const setStatus=t=>{$('#status').textContent=t};

function save(){if(!loaded)return;clearTimeout(tmr);setStatus('Saving…');tmr=setTimeout(async()=>{try{if(db)await db.doc(P).set(st);else localStorage.setItem(LK,JSON.stringify(st));setStatus(mode)}catch(e){setStatus('Could not save — '+(e.message||'try again'))}},600)}

/* ---------- render ---------- */
function renderStatic(){
 $('#persp').innerHTML=PERSP.map(([h,q,f])=>`<div class="card"><h3>${h}</h3><p>${q}</p><p class="sm mut">${f}</p></div>`).join('');
 $('#prio').innerHTML=PRIO.map(([h,d])=>`<div class="fig" style="display:block"><b style="font-size:20px">${h}</b><div class="mut">${d}</div></div>`).join('');
 $('#ratio').innerHTML=RATIO.map(([p,h,d])=>`<div style="margin:14px 0"><div style="display:flex;justify-content:space-between;gap:10px"><b>${h}</b><b class="num" style="font-size:24px">${p}%</b></div><div class="bar" style="height:14px"><i style="width:${p}%"></i></div><div class="sm mut">${d}</div></div>`).join('');
 $('#lesson').innerHTML=LESSON.map(([h,d])=>`<li><b>${h}</b><span class="sm mut">${d}</span></li>`).join('');
 $('#tmpl').innerHTML=TMPL.map(t=>`<li class="sm"><b>${t}</b></li>`).join('');
 const tot=DAILY.reduce((a,d)=>a+d[1],0);
 $('#daily').innerHTML=DAILY.map(([h,m,d])=>`<div class="row"><div><b>${h}</b><div class="sm mut">${d}</div></div><div class="bar"><i style="width:${m/90*100}%"></i></div><div><b>${m}</b> min</div></div>`).join('')+`<div class="row"><b>Total</b><span></span><b>${Math.floor(tot/60)} h ${tot%60} m</b></div>`;
 $('#rot').innerHTML=ROT.map(([d,f])=>`<tr><td><b>${d}</b></td><td>${f}</td></tr>`).join('');
 $('#free').innerHTML=FREE.map(([n,u,d])=>`<tr><td><a href="${u}">${n}</a></td><td>${d}</td></tr>`).join('');
 $('#prim').innerHTML=PRIM.map(([n,u,d])=>`<div><a href="${u}"><b>${n}</b></a><div class="sm mut">${d}</div></div>`).join('');
 $('#lBlock').innerHTML=BLOCKS.map(b=>`<option>${b}</option>`).join('');
 $('#aType').innerHTML=GRADES.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');
 $('#aSchool').innerHTML='<option value="0">Integrated / none</option>'+SCHOOLS.map(s=>`<option value="${s.id}">${s.id}. ${esc(s.n)}</option>`).join('');
 $('#lSchool').innerHTML=SCHOOLS.map(s=>`<option value="${s.id}">${s.id}. ${esc(s.n)}</option>`).join('')+'<option value="0">General / current affairs</option>';
}
const STABS=[['learn','Study notes'],['topics','Topics'],['test','Self-test'],['mat','Material'],['mine','My notes']];
const cb=(k,on,label,extra='')=>`<label class="chk"><input type="checkbox" data-k="${k}"${on?' checked':''}><span>${label}${extra}</span></label>`;

function renderAll(){
 $('#start').value=st.start||'';
 const cw=curWeek();
 // months / weeks
 $('#months').innerHTML=MONTHS.map(([t,o],mi)=>`<h2 style="margin-top:28px">Month ${mi+1}: ${t}</h2><p class="mut">Output: <b>${o}</b></p>`+WEEKS.map((w,wi)=>w.m!==mi?'':`<div class="week${wi+1===cw?' now':''}" id="week-${wi+1}"><input type="checkbox" data-k="weeks:${wi+1}" aria-label="Week ${wi+1} complete"${st.weeks[wi+1]?' checked':''} style="width:24px;height:24px;min-height:0;accent-color:var(--tom)"><div><div class="sm mut">Week ${wi+1}${wi+1===cw?' · this week':''} · ${weekDates(wi+1)}</div><h3>${w.t}</h3><ul class="tight">${w.i.map(x=>`<li>${x}</li>`).join('')}</ul><p style="margin:.4em 0"><span class="tag">Deliverable</span> ${w.o}</p><textarea data-k="wn:${wi+1}" placeholder="Notes, reflections, links to your work">${esc(st.wn[wi+1])}</textarea></div></div>`).join('')).join('');
 // schools
 $('#schoolList').innerHTML=SCHOOLS.map(s=>{
  const grp=s.g.map(([h],gi)=>{const its=s.items.filter(x=>x.id.startsWith(`s${s.id}-${gi}-`));return `<div class="grp"><h4>${h}</h4><div class="cols">${its.map(x=>cb('topics:'+x.id,st.topics[x.id],x.t)).join('')}</div></div>`}).join('');
  const cases=L(s.c),t=stab[s.id]||'learn',pn=k=>`data-p="${s.id}:${k}"${t!==k?' hidden':''}`;
  return `<details class="sc" id="school-${s.id}"><summary><span class="num">${s.id}</span><div><h3>${s.n}</h3><p>${s.why}</p></div><span class="cnt" data-c="sch${s.id}"></span></summary><div class="body">
  <div class="bar" style="margin-bottom:8px"><i data-b="sch${s.id}" style="width:0"></i></div>
  <div class="stabs">${STABS.map(([k,n])=>`<button type="button" data-tab="${s.id}:${k}" aria-pressed="${t===k}">${n}</button>`).join('')}</div>
  <div ${pn('learn')}>${s.note?`<div class="card tint sm" style="margin-bottom:18px">${s.note}</div>`:''}
   <dl class="ki">${s.k.map(([h,d])=>`<div><dt>${h}</dt><dd>${d}</dd></div>`).join('')}</dl>
   ${s.f?`<div class="grp"><h4>Key formulas</h4><pre class="fx">${esc(s.f)}</pre></div>`:''}
   ${cases.length?`<div class="grp"><h4>Case studies</h4><ul class="tight">${cases.map(c=>`<li>${c}</li>`).join('')}</ul></div>`:''}
   ${s.a?`<div class="grp"><h4>Practical assignment</h4><p style="margin:0">${s.a}</p></div>`:''}</div>
  <div ${pn('topics')}><p class="sm mut" style="margin-top:0">Tick a topic once you can explain it without notes.</p>${grp}</div>
  <div ${pn('test')}><p class="sm mut" style="margin-top:0">Answer out loud or on paper first, then open the answer and mark yourself. <span data-c="qz${s.id}"></span></p>
   ${s.q.map((q,i)=>{const id=`s${s.id}-${i}`,v=st.qz[id]|0;return `<details class="q" data-s="${v}" id="q-${id}"><summary>${q[0]}</summary><div class="qa"><p>${q[1]}</p><div class="qb"><button type="button" data-q="${id}:1" aria-pressed="${v===1}">I knew it</button><button type="button" data-q="${id}:2" aria-pressed="${v===2}">Review again</button></div></div></details>`}).join('')}</div>
  <div ${pn('mat')}><div class="res">${s.m.map(r=>`<div><a href="${r.u}">${r.t}</a> <span class="sm mut">— ${r.d}</span></div>`).join('')}</div>
   <div class="grp"><h4>Further reading</h4><ul class="tight">${s.r.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
  <div ${pn('mine')}><label class="f" style="max-width:260px">Your confidence in this school<select data-k="conf:${s.id}">${['Not rated','1 — just started','2 — basic','3 — working knowledge','4 — can apply it','5 — can teach it'].map((o,i)=>`<option value="${i}"${(st.conf[s.id]|0)===i?' selected':''}>${o}</option>`).join('')}</select></label>
   <label class="f" style="margin-top:14px">Your study notes<textarea data-k="sn:${s.id}" style="min-height:180px" placeholder="Summaries, definitions in your own words, questions to revisit">${esc(st.sn[s.id])}</textarea></label></div>
  </div></details>`}).join('');
 renderCases();
 // books
 $('#books').innerHTML=BOOKS.map(([h,bs])=>`<h3 style="margin-top:22px">${h}</h3>`+bs.map(b=>`<div class="book"><div><b>${b[0]}</b> <span class="mut">· ${b[1]}</span><div class="sm mut">${b[2]}</div></div><select data-k="books:${b.id}" aria-label="Status of ${b[0]}">${BST.map((t,i)=>`<option value="${i}"${(st.books[b.id]|0)===i?' selected':''}>${t}</option>`).join('')}</select></div>`).join('')).join('')+'<p class="sm mut" style="margin-top:14px">Alongside these, use original or scholarly translations of the Arthashastra and Bhagavad Gita, not only modern interpretations.</p>';
 // grades
 renderGrades();
 $('#comp').innerHTML=COMP.map((c,i)=>cb('comp:'+i,st.comp[i],c)).join('');
 $('#cap').innerHTML=CAP.map(([h,d],i)=>cb('cap:'+i,st.cap[i],`<b>${i+1}. ${h}</b>`,`<div class="sm mut">${d}</div>`)).join('');
 renderLog();updateCounts();
}
function weekDates(n){const a=pd(startD());a.setDate(a.getDate()+(n-1)*7);const b=new Date(a);b.setDate(b.getDate()+6);const f=d=>d.toLocaleDateString(undefined,{day:'numeric',month:'short'});return f(a)+' – '+f(b)}

let cf='All';
function renderCases(){
 const tags=['All',...new Set(CASES.map(c=>c.t))];
 $('#cflt').innerHTML=tags.map(t=>`<button type="button" data-f="${t}" aria-pressed="${t===cf}">${t}</button>`).join('');
 $('#caseList').innerHTML=CASES.filter(c=>cf==='All'||c.t===cf).map(c=>`<div class="case"><div><span class="tag">${c.t}</span><h3 style="margin-top:6px">${c.n}</h3><p style="margin:0">${c.q}</p></div><div><select data-k="cases:${c.id}" aria-label="Status of ${c.n}">${['Not started','Researching','Analysis written','Reviewed & lessons extracted'].map((t,i)=>`<option value="${i}"${(st.cases[c.id]|0)===i?' selected':''}>${t}</option>`).join('')}</select><textarea data-k="cn:${c.id}" placeholder="Key insight, decision, what you would have done differently" style="margin-top:8px">${esc(st.cn[c.id])}</textarea></div></div>`).join('');
}

const compAvg=k=>{const xs=as.filter(a=>a.type===k);return xs.length?{v:xs.reduce((t,a)=>t+a.score/a.max*100,0)/xs.length,n:xs.length}:null};
function gradeTotal(){let w=0,s=0;GRADES.forEach(([k,,wt])=>{const c=compAvg(k);const v=c?c.v:st.grades[k];if(v!==undefined&&v!==''&&!isNaN(v)){w+=wt;s+=wt*Number(v)}});return w?{avg:s/w,w}:null}
function renderGrades(){
 $('#gRows').innerHTML=`<div class="gr sm mut"><span>Component</span><span>Weight</span><span>Average</span></div>`+GRADES.map(([k,n,w])=>{const c=compAvg(k);return `<div class="gr"><label for="g-${k}">${n}<small>${c?c.n+' assessment'+(c.n>1?'s':''):'none logged — or enter a score'}</small></label><b>${w}%</b>${c?`<b>${c.v.toFixed(1)}%</b>`:`<input type="number" id="g-${k}" data-k="grades:${k}" min="0" max="100" step="1" value="${st.grades[k]??''}" placeholder="—">`}</div>`}).join('');
 const gn=k=>(GRADES.find(g=>g[0]===k)||[,'Other'])[1];
 const xs=[...as].sort((a,b)=>b.date.localeCompare(a.date)||(b.ts||0)-(a.ts||0));
 $('#asList').innerHTML=xs.length?xs.map(a=>`<div class="ase"><div><b>${esc(a.title)}</b><div class="sm mut">${esc(pd(a.date).toLocaleDateString(undefined,{day:'numeric',month:'short'}))} · ${esc(gn(a.type))}${+a.school?' · School '+esc(a.school):''}</div>${a.note?`<div class="sm">${esc(a.note)}</div>`:''}</div><b>${esc(+(a.score/a.max*100).toFixed(1))}%</b><button class="ghost" data-adel="${esc(a.id)}">Delete</button></div>`).join(''):'<p class="mut">No assessments yet. Your first weekly quiz goes here.</p>';
}
function renderTracker(){
 const cw=curWeek(),mins=log.reduce((a,e)=>a+(+e.min||0),0);
 const allT=SCHOOLS.flatMap(s=>s.items),td=allT.filter(x=>st.topics[x.id]).length;
 const nq=SCHOOLS.reduce((a,s)=>a+s.q.length,0),qk=Object.values(st.qz).filter(v=>v===1).length;
 const gt=gradeTotal();
 const days=new Set(log.map(e=>e.date));let streak=0;const d=new Date();if(!days.has(ymd(d)))d.setDate(d.getDate()-1);while(days.has(ymd(d))){streak++;d.setDate(d.getDate()-1)}
 const wkM=log.filter(e=>progWeek(e.date)===Math.max(cw,1)).reduce((a,e)=>a+(+e.min||0),0);
 $('#kpis').innerHTML=[
  [cw?`${cw}<small> / 26</small>`:'—','Programme week'],[`${count(st.weeks)}<small> / 26</small>`,'Weeks completed'],
  [`${fmtH(mins)}<small> h</small>`,'Total study hours'],[`${streak}<small> day${streak===1?'':'s'}</small>`,'Study streak'],
  [`${Math.round(td/allT.length*100)}<small>%</small>`,'Topics covered'],[`${qk}<small> / ${nq}</small>`,'Self-test questions known'],
  [`${as.length}`,'Assessments logged'],[gt?`${gt.avg.toFixed(1)}<small>%</small>`:'—','Weighted grade'],
  [`${CASES.filter(c=>(st.cases[c.id]|0)>=2).length}<small> / ${CASES.length}</small>`,'Cases written'],[`${BOOKS.flatMap(g=>g[1]).filter(b=>(st.books[b.id]|0)>=2).length}<small> / ${BOOKS.flatMap(g=>g[1]).length}</small>`,'Books finished']
 ].map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join('');
 $('#trSchools').innerHTML=SCHOOLS.map(s=>{const d=s.items.filter(x=>st.topics[x.id]).length,k=s.q.filter((q,i)=>st.qz[`s${s.id}-${i}`]===1).length,c=st.conf[s.id]|0;return `<div class="tr"><a href="#school-${s.id}">${s.id}. ${s.n}</a><b>${Math.round(d/s.items.length*100)}%</b><div class="bar"><i style="width:${d/s.items.length*100}%"></i></div><small>${d}/${s.items.length} topics · ${k}/${s.q.length} self-test · confidence ${c?c+'/5':'not rated'}</small></div>`}).join('');
 $('#trMonths').innerHTML=MONTHS.map(([t],mi)=>{const ws=WEEKS.map((w,i)=>i).filter(i=>WEEKS[i].m===mi),dn=ws.filter(i=>st.weeks[i+1]).length;return `<div class="tr"><span>Month ${mi+1}: ${t}</span><b>${dn}/${ws.length}</b><div class="bar"><i style="width:${dn/ws.length*100}%"></i></div></div>`}).join('');
 $('#trWeek').innerHTML=`<div class="tr"><span>${(wkM/60).toFixed(1)} of 28.5 hours</span><b>${Math.round(wkM/60/28.5*100)}%</b><div class="bar"><i style="width:${Math.min(100,wkM/60/28.5*100)}%"></i></div></div>`;
}

function updateCounts(){
 const cw=curWeek(),wd=count(st.weeks);
 const allT=SCHOOLS.flatMap(s=>s.items),td=allT.filter(x=>st.topics[x.id]).length;
 const mins=log.reduce((a,e)=>a+(+e.min||0),0);
 const target=cw*28.5;
 const gt=gradeTotal(),cd=count(st.comp);
 const set=(k,t)=>document.querySelectorAll(`[data-c="${k}"]`).forEach(e=>e.textContent=t);
 set('weeks',`${wd} of 26 weeks complete`);set('topics',`${td} of ${allT.length} topics`);
 set('cases',`${CASES.filter(c=>(st.cases[c.id]|0)>=2).length} of ${CASES.length} cases written`);
 set('books',`${BOOKS.flatMap(g=>g[1]).filter(b=>(st.books[b.id]|0)>=2).length} of ${BOOKS.flatMap(g=>g[1]).length} finished`);
 set('hours',`${fmtH(mins)} hours logged`);set('comp',`${cd} of 12 completed`);set('cap',`${count(st.cap)} of 8 components built`);
 SCHOOLS.forEach(s=>{set('qz'+s.id,`${s.q.filter((q,i)=>st.qz[`s${s.id}-${i}`]===1).length} of ${s.q.length} known.`)});
 SCHOOLS.forEach(s=>{const d=s.items.filter(x=>st.topics[x.id]).length;set('sch'+s.id,`${d}/${s.items.length}`);const b=document.querySelector(`[data-b="sch${s.id}"]`);if(b)b.style.width=d/s.items.length*100+'%'});
 // figs
 $('#figs').innerHTML=[
  ['Programme week',cw?`${cw}<small> / 26</small>`:'<small>starts '+esc(pd(startD()).toLocaleDateString(undefined,{day:'numeric',month:'short'}))+'</small>'],
  ['Hours logged',`${fmtH(mins)}<small> / ${target.toLocaleString()} h due</small>`],
  ['Topics covered',`${Math.round(td/allT.length*100)}<small>%</small>`],
  ['Self-test known',`${Object.values(st.qz).filter(v=>v===1).length}<small> / ${SCHOOLS.reduce((a,s)=>a+s.q.length,0)}</small>`],
  ['Assessments',`${as.length}`],
  ['Competencies',`${cd}<small> / 12</small>`],
  ['Weighted grade',gt?`${gt.avg.toFixed(1)}<small>%</small>`:'<small>no scores yet</small>']
 ].map(([l,v])=>`<div class="fig"><span>${l}</span><b>${v}</b></div>`).join('');
 // board
 $('#board').innerHTML=MONTHS.map(([t],mi)=>`<div class="mo"><h4>Month ${mi+1}<span>${t}</span></h4>${WEEKS.map((w,wi)=>w.m!==mi?'':`<a href="#plan" data-w="${wi+1}" class="wk${st.weeks[wi+1]?' done':''}${wi+1===cw?' now':''}"><b>W${wi+1}</b>${w.t}</a>`).join('')}</div>`).join('');
 // this week
 const tw=WEEKS[(cw||1)-1];
 $('#thisweek').innerHTML=`<div class="sm mut">${cw?'This week':'First week'} · Month ${tw.m+1}</div><h3>${tw.t}</h3><ul class="tight sm">${tw.i.map(x=>`<li>${x}</li>`).join('')}</ul><p class="sm" style="margin:.4em 0 0"><b>Deliverable:</b> ${tw.o}</p>`;
 // grades
 $('#gTotal').textContent=gt?gt.avg.toFixed(1)+'%':'—';
 $('#gNote').textContent=gt?(gt.w<100?`Based on ${gt.w}% of the weight scored so far.`:'All components scored.'):'Log assessments below, or enter a score per component.';
 renderTracker();
 renderScore();
}

function renderLog(){
 const mins=log.reduce((a,e)=>a+(+e.min||0),0);
 const cw=Math.max(curWeek(),1);
 const byW={};log.forEach(e=>{const w=progWeek(e.date);byW[w]=(byW[w]||0)+(+e.min||0)});
 const from=Math.max(1,cw-7),rows=[];for(let w=from;w<=cw;w++)rows.push(w);
 $('#wkHours').innerHTML=rows.map(w=>{const h=(byW[w]||0)/60;return `<div class="row"><b>Week ${w}</b><div class="bar"><i style="width:${Math.min(100,h/28.5*100)}%"></i></div><span><b>${h.toFixed(1)}</b> h</span></div>`}).join('')+'<p class="sm mut">Bar full = 28.5 h target. Sessions before your start date are not shown here.</p>';
 const byS={};log.forEach(e=>{byS[e.school]=(byS[e.school]||0)+(+e.min||0)});
 const mx=Math.max(1,...Object.values(byS));
 const sn=id=>+id?SCHOOLS[id-1].n:'General / current affairs';
 $('#scHours').innerHTML=Object.keys(byS).length?Object.entries(byS).sort((a,b)=>b[1]-a[1]).map(([id,m])=>`<div class="row"><span class="sm">${esc(sn(id))}</span><div class="bar"><i style="width:${m/mx*100}%"></i></div><span><b>${fmtH(m)}</b> h</span></div>`).join(''):'<p class="mut">No sessions yet — add your first one above.</p>';
 const sorted=[...log].sort((a,b)=>b.date.localeCompare(a.date)||(b.ts||0)-(a.ts||0));
 $('#entries').innerHTML=sorted.length?sorted.map(e=>`<div class="ent"><span>${esc(pd(e.date).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'}))}</span><b>${esc(e.min)} m</b><div><b class="sm">${esc(e.block)}</b> · <span class="sm mut">${esc(sn(e.school))}</span><div>${esc(e.note)}</div></div><button class="ghost" data-del="${esc(e.id)}">Delete</button></div>`).join(''):'<p class="mut">Your logged sessions will appear here.</p>';
}

/* ---------- events ---------- */
document.addEventListener('change',e=>{
 const k=e.target.dataset?.k;if(!k||e.target.tagName==='TEXTAREA')return;
 if(!loaded){setStatus('Still loading your saved progress — try again in a moment.');return}
 if(k==='start'){st.start=e.target.value;save();renderAll();return}
 const[g,id]=k.split(':');
 if(e.target.type==='checkbox')st[g][id]=e.target.checked;
 else if(g==='grades'){const v=e.target.value;if(v==='')delete st.grades[id];else st.grades[id]=Math.max(0,Math.min(100,+v))}
 else if(g==='conf'){st.conf[id]=+e.target.value}
 else st[g][id]=+e.target.value;
 save();updateCounts();
 if(g==='md'||g==='mi')renderModelList();if(g==='lg')renderLegends();if(g==='les'&&openCourse){const y=scrollY;renderCourse(openCourse.id);scrollTo(0,y)}
});
document.addEventListener('input',e=>{const k=e.target.dataset?.k;if(!k||e.target.tagName!=='TEXTAREA'||!loaded)return;const[g,id]=k.split(':');st[g][id]=e.target.value;save()});
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-f]');if(f){cf=f.dataset.f;renderCases();return}
 const tb=e.target.closest('[data-tab]');if(tb){const[sid,k]=tb.dataset.tab.split(':');stab[sid]=k;tb.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===tb));document.querySelectorAll(`[data-p^="${sid}:"]`).forEach(p=>p.hidden=p.dataset.p!==sid+':'+k);return}
 const qb=e.target.closest('[data-q]');if(qb){if(!loaded){setStatus('Still loading — try again in a moment.');return}const[id,v]=qb.dataset.q.split(':');st.qz[id]=st.qz[id]===+v?0:+v;qb.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.q===id+':'+st.qz[id]));qb.closest('details').dataset.s=st.qz[id];save();updateCounts();return}
 const ad=e.target.closest('[data-adel]');if(ad){delAssess(ad.dataset.adel);return}
 const w=e.target.closest('[data-w]');if(w){e.preventDefault();location.hash='plan';setTimeout(()=>document.getElementById('week-'+w.dataset.w)?.scrollIntoView({block:'start'}),30);return}
 const d=e.target.closest('[data-del]');if(d){delEntry(d.dataset.del)}
});
$('#logform').addEventListener('submit',async e=>{
 e.preventDefault();if(!loaded){setStatus('Still loading — try again in a moment.');return}
 const en={id:'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:$('#lDate').value||today(),min:Math.max(1,+$('#lMin').value||0),block:$('#lBlock').value,school:$('#lSchool').value,note:$('#lNote').value.trim(),ts:Date.now()};
 log.push(en);renderLog();updateCounts();$('#lNote').value='';
 try{if(db)await db.doc(LP+'/'+en.id).set(en);else localStorage.setItem(LLK,JSON.stringify(log));setStatus('Session added')}catch(err){setStatus('Could not save the session — '+(err.message||''))}
});
$('#asForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!loaded){setStatus('Still loading — try again in a moment.');return}
 const mx=Math.max(0.5,+$('#aMax').value||100);
 const a={id:'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:$('#aDate').value||today(),type:$('#aType').value,school:$('#aSchool').value,title:$('#aTitle').value.trim()||'Assessment',score:Math.max(0,Math.min(mx,+$('#aScore').value||0)),max:mx,note:$('#aNote').value.trim(),ts:Date.now()};
 as.push(a);renderGrades();updateCounts();$('#aTitle').value='';$('#aScore').value='';$('#aNote').value='';
 try{if(db)await db.doc(AP+'/'+a.id).set(a);else localStorage.setItem(LAK,JSON.stringify(as));setStatus('Assessment added')}catch(err){setStatus('Could not save the assessment — '+(err.message||''))}
});
async function delAssess(id){
 const i=as.findIndex(x=>x.id===id);if(i<0)return;const[gone]=as.splice(i,1);renderGrades();updateCounts();
 try{if(db)await db.doc(AP+'/'+id).delete();else localStorage.setItem(LAK,JSON.stringify(as));setStatus('Assessment deleted')}catch(err){as.push(gone);renderGrades();updateCounts();setStatus('Could not delete')}
}
async function delEntry(id){
 const i=log.findIndex(x=>x.id===id);if(i<0)return;const[gone]=log.splice(i,1);renderLog();updateCounts();
 try{if(db)await db.doc(LP+'/'+id).delete();else localStorage.setItem(LLK,JSON.stringify(log));setStatus('Session deleted')}catch(err){log.push(gone);renderLog();updateCounts();setStatus('Could not delete')}
}

/* ================= v4: courses, models, flashcards, legends, news, score ================= */
const COURSES=window.COURSES||[];
const MODELS=window.MODELS||null;
const LEGENDS=window.LEGENDS||[];
const paras=a=>(Array.isArray(a)?a:[a]).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('');
const ul=a=>a&&a.length?`<ul class="tight">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
const safeUrl=u=>/^https:\/\//.test(u||'')?esc(u):'#';
const resList=rs=>(rs||[]).map(r=>`<div><span class="tag">${esc(r.type||'Link')}</span> <a href="${safeUrl(r.url)}">${esc(r.title)}</a>${r.note?` <span class="sm mut">— ${esc(r.note)}</span>`:''}</div>`).join('');
const codeBlock=(src,lang)=>`<div class="code"><div class="codebar"><span>${esc(lang||'python')}</span><button type="button" class="ghost" data-copy>Copy</button></div><pre><code>${esc(src)}</code></pre></div>`;

/* ---------- courses ---------- */
let openCourse=null;
const lessonsOf=c=>c.lessons||[];
function courseProg(c){const ls=lessonsOf(c),d=ls.filter(l=>st.les[l.id]).length;let qs=0,qt=0;ls.forEach(l=>{const r=st.cq[l.id];if(r){qs+=r.s;qt+=r.t}});return{d,n:ls.length,qs,qt}}
function renderCourseGrid(){
 if(!COURSES.length){$('#courseGrid').innerHTML='<p class="mut">Course files are loading or missing.</p>';return}
 $('#courseGrid').innerHTML=COURSES.map(c=>{const p=courseProg(c);return `<a class="ccard" href="#course-${esc(c.id)}"><span class="sm mut">${esc(c.level||'')} · ${p.n} lessons</span><h3>${esc(c.title)}</h3><p class="sm">${esc(c.summary)}</p><div class="bar"><i style="width:${p.n?p.d/p.n*100:0}%"></i></div><span class="sm mut">${p.d}/${p.n} lessons done${p.qt?` · quiz ${Math.round(p.qs/p.qt*100)}%`:''}</span></a>`}).join('');
}
function renderCourse(id){
 const c=COURSES.find(x=>x.id===id);if(!c){location.hash='courses';return}
 openCourse=c;const ls=lessonsOf(c);let i=Math.min(st.lastC[c.id]|0,ls.length-1);if(i<0)i=0;
 const l=ls[i],p=courseProg(c),r=st.cq[l.id];
 $('#courseView').innerHTML=`<a href="#courses" class="sm">← All courses</a>
 <div class="top" style="margin-top:10px"><div><h1>${esc(c.title)}</h1><div class="mut">${esc(c.summary)}</div></div><div class="cnt">${p.d}/${p.n} lessons${p.qt?` · quiz ${Math.round(p.qs/p.qt*100)}%`:''}</div></div>
 <div class="cwrap"><aside class="lnav">${ls.map((x,j)=>`<button type="button" data-lesson="${j}" aria-pressed="${j===i}"><span>${st.les[x.id]?'✓':j+1}</span>${esc(x.title)}</button>`).join('')}
  <div class="grp"><h4>You will be able to</h4>${ul(c.outcomes)}</div></aside>
 <article class="lesson"><div class="sm mut">Lesson ${i+1} of ${ls.length}${l.minutes?` · about ${esc(l.minutes)} min`:''}</div><h2>${esc(l.title)}</h2>
  ${paras(l.body)}
  ${l.keypoints&&l.keypoints.length?`<div class="card tint"><h4 class="h4">Key points</h4>${ul(l.keypoints)}</div>`:''}
  ${l.formula?`<div class="grp"><h4>Formulas</h4><pre class="fx">${esc(l.formula)}</pre></div>`:''}
  ${l.example?`<div class="grp"><h4>${esc(l.example.title||'Worked example')}</h4>${paras(l.example.body)}</div>`:''}
  ${l.code&&l.code.src?`<div class="grp"><h4>Python</h4>${codeBlock(l.code.src,l.code.lang)}</div>`:''}
  ${l.pitfalls&&l.pitfalls.length?`<div class="grp"><h4>Pitfalls and limits</h4>${ul(l.pitfalls)}</div>`:''}
  ${(l.quiz||[]).length?`<div class="grp"><h4>Lesson quiz</h4><form id="lq" data-lid="${esc(l.id)}">${l.quiz.map((q,qi)=>`<fieldset class="mcq"><legend>${qi+1}. ${esc(q.q)}</legend>${q.options.map((o,oi)=>`<label class="chk"><input type="radio" name="q${qi}" value="${oi}"><span>${esc(o)}</span></label>`).join('')}<p class="why" hidden></p></fieldset>`).join('')}<button type="submit">Check answers</button> <span id="lqRes" class="cnt">${r?`Last score: ${r.s}/${r.t}`:''}</span></form></div>`:''}
  <label class="f" style="margin-top:20px">Your notes on this lesson<textarea data-k="ln:${esc(l.id)}" placeholder="Summarise in your own words; questions to revisit">${esc(st.ln[l.id])}</textarea></label>
  ${cb('les:'+l.id,st.les[l.id],'<b>Mark lesson complete</b>')}
  <div class="pn">${i>0?`<button type="button" class="ghost" data-lesson="${i-1}">← Previous</button>`:'<span></span>'}${i<ls.length-1?`<button type="button" data-lesson="${i+1}">Next lesson →</button>`:''}</div>
 </article></div>
 ${c.project?`<div class="card tint" style="margin-top:32px"><h3>Course project: ${esc(c.project.title)}</h3><p style="margin:0">${esc(c.project.brief)}</p></div>`:''}
 <h2 style="margin-top:40px">Course resources</h2><div class="res">${resList(c.resources)}</div>`;
}

/* ---------- model library ---------- */
let mCat='all',mQ='';
const LV=['','Core','Intermediate','Advanced'];
const MI_ST=['Not started','Studied the theory','Implemented in Python','Tested on real data','Limitations documented'];
function renderModelsStatic(){
 if(!MODELS){$('#mLib').innerHTML='<p class="mut">Model library file is loading or missing.</p>';return}
 const M=MODELS;
 $('#mLesson').textContent=M.lesson||'';$('#mIntro').textContent=M.intro||'';
 $('#mFirst').innerHTML=(M.first||[]).map(f=>`<div class="card"><h3>${esc(f.role)}</h3><p class="sm mut">${esc(f.focus)}</p>${ul(f.list)}</div>`).join('');
 $('#mDepth').textContent=M.depth||(M.first&&M.first.depth)||'Knowing 100 model names is not the same as being able to implement even five of them. Prioritise depth.';
 $('#mStages').innerHTML=(M.stages||[]).map((s,i)=>`<li><b>Stage ${i+1}: ${esc(s.name)}</b><span class="sm mut">${esc(s.detail)}</span></li>`).join('');
 $('#mCats').innerHTML=`<button type="button" data-mc="all" aria-pressed="true">All</button>`+(M.cats||[]).map(c=>`<button type="button" data-mc="${esc(c.id)}" aria-pressed="false">${esc(c.name.replace(/ Models?$/,'').replace(/ Models in Finance$/,''))}</button>`).join('');
 $('#mImpl').innerHTML=(M.impl||[]).map((m,i)=>`<details class="sc"><summary><span class="num">${i+1}</span><div><h3>${esc(m.name)}</h3><p>${esc(m.cat)} — ${esc(m.why)}</p></div><span class="cnt" data-c="mi${i}"></span></summary><div class="body">
  <label class="f" style="max-width:300px;margin-bottom:12px">Your status<select data-k="mi:${i}">${MI_ST.map((t,j)=>`<option value="${j}"${(st.mi[i]|0)===j?' selected':''}>${t}</option>`).join('')}</select></label>
  ${paras(m.theory)}${m.formula?`<div class="grp"><h4>Formulas</h4><pre class="fx">${esc(m.formula)}</pre></div>`:''}
  ${m.code?`<div class="grp"><h4>Python implementation</h4>${codeBlock(m.code,'python')}</div>`:''}
  ${m.interpret&&m.interpret.length?`<div class="grp"><h4>Reading the output</h4>${ul(m.interpret)}</div>`:''}
  ${m.limits&&m.limits.length?`<div class="grp"><h4>Limitations</h4>${ul(m.limits)}</div>`:''}
  ${m.data?`<p class="sm"><b>Real data:</b> ${esc(m.data)}</p>`:''}</div></details>`).join('');
 $('#mWarn').textContent=M.warning||'';$('#mStart').textContent=M.start||'';
 $('#mRefs').innerHTML=(M.refs||[]).map(r=>`<li><i>${esc(r.title)}</i> — ${esc(r.author)}</li>`).join('');
 $('#mRes').innerHTML=resList(M.resources);
 renderModelList();
}
function renderModelList(){
 if(!MODELS)return;const q=mQ.toLowerCase();
 $('#mLib').innerHTML=(MODELS.cats||[]).filter(c=>mCat==='all'||c.id===mCat).map(c=>{
  const ms=c.models.map((m,i)=>({m,k:c.id+'-'+i})).filter(({m})=>!q||(m.n+' '+m.use+' '+(m.explain||'')).toLowerCase().includes(q));
  if(!ms.length)return'';
  return `<div class="grp"><h3>${esc(c.name)} <span class="sm mut">${ms.filter(x=>st.md[x.k]).length}/${ms.length} studied</span></h3>${c.intro?`<p class="sm mut">${esc(c.intro)}</p>`:''}${ms.map(({m,k})=>`<div class="mrow"><input type="checkbox" data-k="md:${k}" aria-label="Studied ${esc(m.n)}"${st.md[k]?' checked':''}><details><summary><b>${esc(m.n)}</b> <span class="mut">— ${esc(m.use)}</span>${m.level?` <span class="lv">${LV[m.level]||''}</span>`:''}</summary>${m.explain?`<p>${esc(m.explain)}</p>`:''}${m.formula?`<pre class="fx">${esc(m.formula)}</pre>`:''}</details></div>`).join('')}</div>`}).join('')||'<p class="mut">No models match.</p>';
}

/* ---------- legends ---------- */
let lgCat='All',lgQ='';
const LG_ST=['Not read','Read','Notes written'];
function renderLegends(){
 if(!LEGENDS.length){$('#lgList').innerHTML='<p class="mut">Case files are loading or missing.</p>';return}
 const cats=['All',...new Set(LEGENDS.map(x=>x.cat))];
 $('#lgCats').innerHTML=cats.map(c=>`<button type="button" data-lgc="${esc(c)}" aria-pressed="${c===lgCat}">${esc(c)}</button>`).join('');
 const q=lgQ.toLowerCase();
 const xs=LEGENDS.filter(x=>(lgCat==='All'||x.cat===lgCat)&&(!q||(x.name+' '+x.hook+' '+x.region+' '+x.era).toLowerCase().includes(q)));
 $('#lgList').innerHTML=xs.map(x=>`<details class="sc lg" id="lg-${esc(x.id)}"><summary><span class="lgm">${(st.lg[x.id]|0)>0?'✓':''}</span><div><h3>${esc(x.name)}</h3><p>${esc(x.era)} · ${esc(x.region)} · ${esc(x.cat)}</p><p class="hook">${esc(x.hook)}</p></div><span></span></summary><div class="body">
  ${paras(x.story)}
  <div class="grid2" style="gap:24px"><div><h4 class="h4">The strategic problem</h4><p>${esc(x.problem)}</p><h4 class="h4">Key moves</h4>${ul(x.moves)}</div><div><h4 class="h4">Outcome</h4><p>${esc(x.outcome)}</p><h4 class="h4">Lessons</h4>${ul(x.lessons)}</div></div>
  ${x.caution?`<div class="card tint sm" style="margin-top:12px"><b>Caution:</b> ${esc(x.caution)}</div>`:''}
  ${(x.read||[]).length?`<p class="sm">Read more: ${x.read.map(r=>`<a href="${safeUrl(r.url)}">${esc(r.title)}</a>`).join(' · ')}</p>`:''}
  <div class="grid2" style="gap:16px;margin-top:8px"><label class="f">Status<select data-k="lg:${esc(x.id)}">${LG_ST.map((t,j)=>`<option value="${j}"${(st.lg[x.id]|0)===j?' selected':''}>${t}</option>`).join('')}</select></label>
  <label class="f">Your notes<textarea data-k="lgn:${esc(x.id)}" placeholder="What would you have done? What applies today?">${esc(st.lgn[x.id])}</textarea></label></div>
 </div></details>`).join('')||'<p class="mut">No cases match.</p>';
 $('#lgCount').textContent=`${xs.length} of ${LEGENDS.length} shown · ${LEGENDS.filter(x=>(st.lg[x.id]|0)>0).length} read`;
}

/* ---------- flashcards & spaced repetition ---------- */
let srs={},uc=[],SP='',CP='',stmr=null,sess=null;
const LSK='gsmba-srs',LUK='gsmba-cards';
function allCards(){
 const out=[];
 SCHOOLS.forEach(s=>{(s.k||[]).forEach(([t,d],i)=>out.push({id:`k${s.id}-${i}`,deck:'s'+s.id,f:t,b:d}));(s.q||[]).forEach(([q,a],i)=>out.push({id:`q${s.id}-${i}`,deck:'s'+s.id,f:q,b:a}))});
 COURSES.forEach(c=>lessonsOf(c).forEach(l=>{(l.quiz||[]).forEach((q,i)=>out.push({id:`c-${l.id}-${i}`,deck:'c-'+c.id,f:q.q,b:(q.options[q.answer]||'')+(q.why?'\n\n'+q.why:'')}));(l.keypoints||[]).forEach((k,i)=>out.push({id:`p-${l.id}-${i}`,deck:'c-'+c.id,f:`${l.title}: key point ${i+1} — recall it`,b:k}))}));
 if(MODELS)(MODELS.cats||[]).forEach(c=>c.models.forEach((m,i)=>out.push({id:`m-${c.id}-${i}`,deck:'models',f:`${m.n} — what is it used for and how does it work?`,b:m.use+(m.explain?'\n\n'+m.explain:'')+(m.formula?'\n\n'+m.formula:'')})));
 LEGENDS.forEach(x=>{out.push({id:`lg-${x.id}`,deck:'legends',f:`${x.name}: what was the core strategic problem?`,b:x.problem});if(x.lessons&&x.lessons[0])out.push({id:`lgl-${x.id}`,deck:'legends',f:`${x.name}: name one lesson for business or investors.`,b:x.lessons.join('\n')})});
 uc.forEach(c=>out.push({id:'u-'+c.id,deck:'mine',f:c.f,b:c.b,own:c.id,tag:c.tag}));
 return out;
}
const DECKS=()=>[['all','All cards'],...SCHOOLS.map(s=>['s'+s.id,`School ${s.id}: ${s.n}`]),...COURSES.map(c=>['c-'+c.id,'Course: '+c.title]),['models','Finance model library'],['legends','Great lives, firms & empires'],['mine','My cards']];
const addDays=(ds,n)=>{const d=pd(ds);d.setDate(d.getDate()+Math.round(n));return ymd(d)};
function schedule(c,g){ // g: 0 again,1 hard,2 good,3 easy
 const s=srs[c.id]?{...srs[c.id]}:{e:2.5,i:0,r:0,l:0};
 if(g===0){s.r=0;s.l=(s.l|0)+1;s.e=Math.max(1.3,s.e-0.2);s.i=1}
 else{
  if(g===1){s.e=Math.max(1.3,s.e-0.15);s.i=s.r===0?1:Math.max(1,s.i*1.2)}
  else if(g===2){s.i=s.r===0?1:s.r===1?3:s.i*s.e}
  else{s.e+=0.15;s.i=s.r===0?3:s.r===1?5:s.i*s.e*1.3}
  s.r++;
 }
 s.i=Math.min(365,Math.round(s.i*10)/10);s.d=addDays(today(),Math.max(1,s.i));s.t=today();
 return s;
}
const nextLabel=(c,g)=>{const i=schedule(c,g).i;return g===0?'again today':i<1.5?'1 day':i<30?Math.round(i)+' days':Math.round(i/30)+' mo'};
function deckCards(dk){const a=allCards();return dk==='all'?a:a.filter(c=>c.deck===dk)}
function srsStats(dk){
 const cs=deckCards(dk),t=today();let due=0,nw=0,lrn=0,mat=0;
 cs.forEach(c=>{const s=srs[c.id];if(!s)nw++;else{lrn++;if(s.i>=21)mat++;if(s.d<=t)due++}});
 return{n:cs.length,due,nw,lrn,mat};
}
function newLeft(){return Math.max(0,(st.newPer||20)-((st.nw||{})[today()]|0))}
function renderCards(){
 const dk=$('#fDeck').value||'all',s=srsStats(dk),rv=(st.rv||{})[today()]|0;
 $('#fStats').innerHTML=[[s.due,'Due today'],[Math.min(s.nw,newLeft()),'New available today'],[rv,'Reviewed today'],[s.lrn,'Learning'],[s.mat,'Mature (21+ days)'],[s.n,'Cards in deck']].map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join('');
 const days=[];for(let i=0;i<14;i++){const d=addDays(today(),i);days.push([d,deckCards(dk).filter(c=>srs[c.id]&&(i===0?srs[c.id].d<=d:srs[c.id].d===d)).length])}
 const mx=Math.max(1,...days.map(d=>d[1]));
 $('#fForecast').innerHTML=`<div class="fc">${days.map(([d,n],i)=>`<div title="${d}: ${n}"><span class="sm">${n}</span><i style="height:${n/mx*100}%"></i><span class="sm mut">${i===0?'Today':pd(d).toLocaleDateString(undefined,{weekday:'short'})}</span></div>`).join('')}</div>`;
 if(!sess)$('#fSession').innerHTML=`<div class="fempty"><h3>${s.due+Math.min(s.nw,newLeft())?`${s.due} due and ${Math.min(s.nw,newLeft())} new cards ready`:'All caught up for today'}</h3><p class="mut">Cards you rate are scheduled again just before you are likely to forget them.</p><button type="button" id="fStart"${s.due+Math.min(s.nw,newLeft())?'':' disabled'}>Start review</button> <button type="button" class="ghost" id="fCram">Practise any 20 cards</button></div>`;
 renderCardList();
}
function startSession(cram){
 const dk=$('#fDeck').value||'all',t=today(),cs=deckCards(dk);
 let q;
 if(cram){q=[...cs].sort(()=>Math.random()-.5).slice(0,20)}
 else{const due=cs.filter(c=>srs[c.id]&&srs[c.id].d<=t).sort((a,b)=>srs[a.id].d.localeCompare(srs[b.id].d));const nw=cs.filter(c=>!srs[c.id]).slice(0,newLeft());q=[...due,...nw]}
 if(!q.length)return;
 sess={q,i:0,show:false,done:0,again:new Set(),counted:new Set(),cram};drawCard();
}
function drawCard(){
 const box=$('#fSession');
 if(!sess)return renderCards();
 if(sess.i>=sess.q.length){box.innerHTML=`<div class="fempty"><h3>Session complete</h3><p>You reviewed ${sess.done} cards. Come back tomorrow for the next due set.</p><button type="button" id="fEnd">Done</button></div>`;return}
 const c=sess.q[sess.i];
 box.innerHTML=`<div class="fcard"><div class="sm mut">${sess.i+1} of ${sess.q.length} · ${esc((DECKS().find(d=>d[0]===c.deck)||['',''])[1])}${srs[c.id]?'':' · new'}</div>
 <div class="front">${esc(c.f)}</div>
 ${sess.show?`<div class="back">${esc(c.b).replace(/\n/g,'<br>')}</div><div class="rate">${['Again','Hard','Good','Easy'].map((n,g)=>`<button type="button" data-rate="${g}" class="${g===2?'':'ghost'}"><b>${n}</b><span class="sm">${sess.cram?'':nextLabel(c,g)}</span></button>`).join('')}</div><p class="sm mut">Keys: 1 Again · 2 Hard · 3 Good · 4 Easy</p>`:`<button type="button" id="fShow">Show answer</button> <span class="sm mut">or press Space</span>`}
 </div>`;
}
function rate(g){
 if(!sess||!sess.show)return;const c=sess.q[sess.i];
 if(!sess.cram){if(!srs[c.id]&&!sess.counted.has(c.id)){sess.counted.add(c.id);st.nw=st.nw||{};st.nw[today()]=(st.nw[today()]|0)+1}srs[c.id]=schedule(c,g);saveSrs()}
 if(g===0&&!sess.again.has(c.id)){sess.again.add(c.id);sess.q.push(c)}
 st.rv=st.rv||{};st.rv[today()]=(st.rv[today()]|0)+1;save();
 sess.done++;sess.i++;sess.show=false;drawCard();updateCounts();
}
function saveSrs(){clearTimeout(stmr);stmr=setTimeout(async()=>{try{if(db)await db.doc(SP).set({c:srs});else localStorage.setItem(LSK,JSON.stringify(srs))}catch(e){setStatus('Could not save flashcard progress')}},800)}
function renderCardList(){
 const q=($('#fSearch').value||'').toLowerCase(),dk=$('#fDeck').value||'all';
 const xs=deckCards(dk).filter(c=>!q||(c.f+' '+c.b).toLowerCase().includes(q));
 $('#fList').innerHTML=xs.slice(0,60).map(c=>{const s=srs[c.id];return `<div class="ase"><div><b>${esc(c.f)}</b><div class="sm mut">${esc(c.b.split('\n')[0]).slice(0,180)}</div></div><span class="sm mut">${s?`due ${esc(pd(s.d).toLocaleDateString(undefined,{day:'numeric',month:'short'}))}`:'new'}</span>${c.own?`<button type="button" class="ghost" data-cdel="${esc(c.own)}">Delete</button>`:'<span></span>'}</div>`}).join('')+(xs.length>60?`<p class="sm mut">Showing 60 of ${xs.length} — search to narrow down.</p>`:'')||'<p class="mut">No cards match.</p>';
}

/* ---------- news ---------- */
let news=[],newsState='loading';
const NCAT=[['finance','Finance'],['geopolitics','Geopolitics'],['ai_tech','AI & technology'],['economics','Economics'],['markets','Stock markets'],['ipo','IPOs']];
let nCat='finance';
const tbl=(rows,cols)=>rows&&rows.length?`<div class="scroll"><table><thead><tr>${cols.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(c=>`<td>${c[0]==='chg'?`<span class="${/^-|−/.test(r.chg||'')?'dn':'up'}">${esc(r.chg)}</span>`:esc(r[c[0]])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="sm mut">Not available for this day.</p>';
function renderNews(){
 const sel=$('#nDate');
 if(!news.length){sel.innerHTML='';$('#nBody').innerHTML=`<div class="card tint"><b>${newsState==='loading'?'Loading briefings…':newsState==='nodb'?'Briefings need your account connection, which this view does not have.':'No briefings yet.'}</b><p class="sm" style="margin:6px 0 0">Briefings appear here: researched ones from Claude, and an automatic market snapshot each weekday evening. Ask Claude in your chat for “today's briefing” at any time.</p></div>`;renderJournal(today());return}
 const K=n=>n.key||n.date;const cur=sel.value&&news.find(n=>K(n)===sel.value)?sel.value:K(news[0]);
 sel.innerHTML=news.map(n=>`<option value="${esc(K(n))}"${K(n)===cur?' selected':''}>${esc(pd(n.date).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'}))}${n.origin?' · '+esc(n.origin):''}</option>`).join('');
 const n=news.find(x=>K(x)===cur);const H=n.headlines||{};
 const it=x=>`<div class="news"><b>${esc(x.h)}</b>${x.date?` <span class="sm mut">${esc(x.date)}</span>`:''}<p>${esc(x.s)}</p>${x.impact?`<p class="sm"><b>Impact:</b> ${esc(x.impact)}</p>`:''}${x.src&&x.src.url?`<a class="sm" href="${safeUrl(x.src.url)}">${esc(x.src.name||'Source')}</a>`:''}</div>`;
 $('#nBody').innerHTML=`<p class="sm mut">${esc(n.asof)}</p>${n.lesson?`<p class="quote" style="margin:12px 0 20px">${esc(n.lesson)}</p>`:''}${n.summary?`<p><b>${esc(n.summary)}</b></p>`:''}
 <div class="stabs">${NCAT.map(([k,l])=>`<button type="button" data-nc="${k}" aria-pressed="${k===nCat}">${l} <span class="mut">${(H[k]||[]).length}</span></button>`).join('')}</div>
 <div>${(H[nCat]||[]).map(it).join('')||'<p class="mut">No verified items in this category for this day.</p>'}</div>
 <div class="grid2" style="margin-top:32px"><div><h3>Indian indices</h3>${tbl((n.indices||{}).india,[['name','Index'],['level','Level'],['chg','Change'],['session','Session']])}</div><div><h3>Global indices</h3>${tbl((n.indices||{}).global,[['name','Index'],['level','Level'],['chg','Change'],['session','Session']])}</div></div>
 <div class="grid2" style="margin-top:24px"><div><h3>Commodities</h3>${tbl(n.commodities,[['name','Commodity'],['level','Price'],['chg','Change'],['session','Session']])}</div><div><h3>Currencies and yields</h3>${tbl(n.currencies,[['name','Rate'],['level','Level'],['chg','Change'],['session','Session']])}</div></div>
 <h3 style="margin-top:28px">IPOs</h3>${(n.ipos||[]).length?`<div class="scroll"><table class="stack"><thead><tr><th>Company</th><th>Board</th><th>Dates</th><th>Price band</th><th>Size</th><th>Status</th></tr></thead><tbody>${n.ipos.map(p=>`<tr><td><b>${esc(p.name)}</b>${p.note?`<div class="sm mut">${esc(p.note)}</div>`:''}</td><td>${esc(p.exchange)}</td><td>${esc(p.dates)}</td><td>${esc(p.price_band)}</td><td>${esc(p.size)}</td><td>${esc(p.status)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="sm mut">No verified IPO data for this day.</p>'}
 ${(n.watch||[]).length?`<h3 style="margin-top:28px">What to watch</h3>${n.watch.map(w=>`<div class="ase" style="grid-template-columns:minmax(0,1fr)"><div><b>${esc(w.item)}</b><div class="sm">${esc(w.why)}</div></div></div>`).join('')}`:''}
 ${(n.scenarios||[]).length?`<h3 style="margin-top:28px">Scenarios, not predictions</h3><div class="grid4">${n.scenarios.map(s=>`<div class="card"><b>${esc(s.name)}</b>${ul(s.points)}</div>`).join('')}</div>`:''}
 ${(n.perspectives||[]).length?`<h3 style="margin-top:28px">Four perspectives</h3><div class="grid4">${n.perspectives.map(p=>`<div><b>${esc(p.role)}</b><p class="sm">${esc(p.take)}</p></div>`).join('')}</div>`:''}
 ${n.exercise?`<div class="card tint" style="margin-top:24px"><b>Research exercise:</b> ${esc(n.exercise)}</div>`:''}
 ${n.caveats?`<p class="sm mut" style="margin-top:20px"><b>Data notes:</b> ${esc(n.caveats)}</p>`:''}
 ${(n.sources||[]).length?`<details style="margin-top:12px"><summary class="sm">Sources (${n.sources.length})</summary><ul class="tight sm">${n.sources.map(s=>`<li><a href="${safeUrl(s.url)}">${esc(s.name)}</a></li>`).join('')}</ul></details>`:''}`;
 renderJournal(n.date,n.questions);
}
function renderJournal(d,qs){
 $('#nJournal').innerHTML=`<h2>Your market journal — ${esc(pd(d).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}))}</h2><p class="mut">Keep facts, interpretations and predictions apart. Never mix them.</p>${qs&&qs.length?`<div class="card tint sm"><b>Questions to answer</b>${ul(qs)}</div>`:''}
 <div class="grid4" style="margin-top:14px">${[['f','Facts — what happened'],['i','Interpretations — why it happened, what was priced in'],['p','Predictions — what could happen next']].map(([k,l])=>`<label class="f">${l}<textarea data-k="nj:${esc(d)}|${k}" style="min-height:140px">${esc(st.nj[d+'|'+k])}</textarea></label>`).join('')}</div>`;
}

/* ---------- score ---------- */
const RANKS=['Analyst','Associate','Senior Associate','Vice President','Director','Principal','Partner','Managing Partner','Chief Strategist'];
function scoreParts(){
 const allT=SCHOOLS.flatMap(s=>s.items);
 const quizC=Object.values(st.cq).reduce((a,r)=>a+(r.s|0),0);
 const hrs=log.reduce((a,e)=>a+(+e.min||0),0)/60;
 return [
  ['Weeks completed',count(st.weeks),25],['Topics covered',allT.filter(x=>st.topics[x.id]).length,2],['Self-test questions known',Object.values(st.qz).filter(v=>v===1).length,3],
  ['Course lessons completed',count(st.les),15],['Course quiz answers correct',quizC,3],['Flashcard reviews',Object.values(st.rv||{}).reduce((a,v)=>a+v,0),1],
  ['Models studied',count(st.md),2],['Model implementations (per status step)',Object.values(st.mi).reduce((a,v)=>a+(+v||0),0),10],
  ['MBA cases written',CASES.filter(c=>(st.cases[c.id]|0)>=2).length,15],['Great lives read',Object.values(st.lg).filter(v=>v>=1).length,4],['Great lives with notes',Object.values(st.lg).filter(v=>v>=2).length,6],
  ['Books finished',BOOKS.flatMap(g=>g[1]).filter(b=>(st.books[b.id]|0)>=2).length,20],['Assessments logged',as.length,10],['Study hours',Math.floor(hrs),5],
  ['Journal days',new Set(Object.keys(st.nj).filter(k=>st.nj[k]).map(k=>k.split('|')[0])).size,5],
  ['Competencies achieved',count(st.comp),30],['Capstone components',count(st.cap),40]];
}
function score(){const p=scoreParts(),t=p.reduce((a,[,n,w])=>a+n*w,0),lv=Math.min(RANKS.length-1,Math.floor(t/600));return{t,lv,rank:RANKS[lv],next:(lv+1)*600,p}}
function renderScore(){
 const s=score();
 $('#scoreChip').textContent=`${s.t.toLocaleString()} pts · ${s.rank}`;
 if($('#scoreBig')){$('#scoreBig').innerHTML=`<div class="total">${s.t.toLocaleString()}</div><p><b>${s.rank}</b>${s.lv<RANKS.length-1?` <span class="mut">— ${(s.next-s.t).toLocaleString()} points to ${RANKS[s.lv+1]}</span>`:''}</p><div class="bar" style="height:10px"><i style="width:${s.lv<RANKS.length-1?((s.t-s.lv*600)/600*100):100}%"></i></div>`;
  $('#scoreRows').innerHTML=s.p.map(([l,n,w])=>`<div class="gr" style="grid-template-columns:minmax(0,1fr) 70px 80px"><span>${l}<small>${w} pts each</small></span><span>${n.toLocaleString()}</span><b>${(n*w).toLocaleString()}</b></div>`).join('')}
 // tracker extras
 if($('#trCourses'))$('#trCourses').innerHTML=COURSES.map(c=>{const p=courseProg(c);return `<div class="tr"><a href="#course-${esc(c.id)}">${esc(c.title)}</a><b>${p.d}/${p.n}</b><div class="bar"><i style="width:${p.n?p.d/p.n*100:0}%"></i></div><small>${p.qt?`quiz ${p.qs}/${p.qt} correct (${Math.round(p.qs/p.qt*100)}%)`:'no quizzes taken yet'}</small></div>`}).join('')||'<p class="mut">No courses loaded.</p>';
 if($('#trMore')){const fs=srsStats('all'),nm=MODELS?(MODELS.cats||[]).reduce((a,c)=>a+c.models.length,0):0;
  $('#trMore').innerHTML=[['Flashcards due today',fs.due],['Flashcards learning / mature',`${fs.lrn} / ${fs.mat}`],['Models studied',`${count(st.md)} / ${nm}`],['Model implementations at "tested" or better',Object.values(st.mi).filter(v=>v>=3).length+' / '+((MODELS&&MODELS.impl||[]).length)],['Great lives read',`${Object.values(st.lg).filter(v=>v>=1).length} / ${LEGENDS.length}`],['Journal days',new Set(Object.keys(st.nj).filter(k=>st.nj[k]).map(k=>k.split('|')[0])).size]].map(([l,v])=>`<div class="fig"><span>${l}</span><b style="font-size:24px">${esc(v)}</b></div>`).join('')}
 // overview today strip
 if($('#todayStrip')){const fs=srsStats('all'),lc=COURSES.find(c=>st.lastC[c.id]!==undefined)||COURSES[0];
  $('#todayStrip').innerHTML=`<a class="ccard" href="#cards"><span class="sm mut">Spaced revision</span><h3>${fs.due} cards due</h3><p class="sm">${Math.min(fs.nw,newLeft())} new cards available today</p></a>
  ${lc?`<a class="ccard" href="#course-${esc(lc.id)}"><span class="sm mut">Continue course</span><h3>${esc(lc.title)}</h3><p class="sm">${courseProg(lc).d}/${courseProg(lc).n} lessons done</p></a>`:''}
  <a class="ccard" href="#news"><span class="sm mut">Daily brief</span><h3>${news[0]?esc(pd(news[0].date).toLocaleDateString(undefined,{day:'numeric',month:'short'})):'Markets & world'}</h3><p class="sm">Headlines, indices, IPOs and your journal</p></a>
  <a class="ccard" href="#tracker"><span class="sm mut">Study score</span><h3>${s.t.toLocaleString()} pts</h3><p class="sm">${s.rank}</p></a>`}
}

function renderExtra(){renderCourseGrid();renderModelsStatic();renderLegends();$('#fDeck').innerHTML=DECKS().map(([k,l])=>`<option value="${esc(k)}">${esc(l)}</option>`).join('');$('#fNew').value=st.newPer||20;renderCards();renderNews();renderScore()}

/* ---------- v4 events ---------- */
document.addEventListener('click',e=>{
 const t=e.target;
 const cp=t.closest('[data-copy]');if(cp){const code=cp.closest('.code').querySelector('code').textContent;navigator.clipboard?.writeText(code).then(()=>{cp.textContent='Copied';setTimeout(()=>cp.textContent='Copy',1500)},()=>{cp.textContent='Select and copy';});return}
 const ls=t.closest('[data-lesson]');if(ls&&openCourse){st.lastC[openCourse.id]=+ls.dataset.lesson;if(loaded)save();renderCourse(openCourse.id);$('#courseView').scrollIntoView({block:'start'});return}
 const mc=t.closest('[data-mc]');if(mc){mCat=mc.dataset.mc;mc.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===mc));renderModelList();return}
 const lc=t.closest('[data-lgc]');if(lc){lgCat=lc.dataset.lgc;renderLegends();return}
 const nc=t.closest('[data-nc]');if(nc){nCat=nc.dataset.nc;renderNews();return}
 if(t.closest('#fStart')){if(!loaded){setStatus('Still loading — try again in a moment.');return}startSession(false);return}
 if(t.closest('#fCram')){startSession(true);return}
 if(t.closest('#fShow')){sess.show=true;drawCard();return}
 if(t.closest('#fEnd')){sess=null;renderCards();return}
 const rt=t.closest('[data-rate]');if(rt){rate(+rt.dataset.rate);return}
 const cd=t.closest('[data-cdel]');if(cd){delCard(cd.dataset.cdel);return}
});
addEventListener('keydown',e=>{
 if($('#v-cards').hidden||!sess||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;
 if(!sess.show&&(e.key===' '||e.key==='Enter')){e.preventDefault();sess.show=true;drawCard();return}
 if(sess.show&&/^[1-4]$/.test(e.key)){e.preventDefault();rate(+e.key-1)}
});
document.addEventListener('submit',e=>{
 if(e.target.id!=='lq')return;e.preventDefault();
 const f=e.target,lid=f.dataset.lid;let l=null;COURSES.forEach(c=>lessonsOf(c).forEach(x=>{if(x.id===lid)l=x}));if(!l)return;
 let s=0;l.quiz.forEach((q,qi)=>{const v=f.querySelector(`input[name="q${qi}"]:checked`);const ok=v&&+v.value===q.answer;if(ok)s++;const fs=f.querySelectorAll('fieldset')[qi];fs.dataset.ok=ok?'1':'0';const w=fs.querySelector('.why');w.hidden=false;w.textContent=(ok?'Correct. ':'Answer: '+q.options[q.answer]+'. ')+(q.why||'')});
 st.cq[lid]={s,t:l.quiz.length,d:today()};$('#lqRes').textContent=`Score: ${s}/${l.quiz.length}`;
 if(loaded)save();updateCounts();
});
$('#mSearch').addEventListener('input',e=>{mQ=e.target.value;renderModelList()});
$('#lgSearch').addEventListener('input',e=>{lgQ=e.target.value;renderLegends()});
$('#fSearch').addEventListener('input',renderCardList);
$('#fDeck').addEventListener('change',()=>{sess=null;renderCards()});
$('#fNew').addEventListener('change',e=>{st.newPer=Math.max(0,Math.min(200,+e.target.value||0));if(loaded)save();renderCards()});
$('#nDate').addEventListener('change',renderNews);
$('#fForm').addEventListener('submit',async e=>{
 e.preventDefault();if(!loaded){setStatus('Still loading — try again in a moment.');return}
 const c={id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),f:$('#fFront').value.trim(),b:$('#fBack').value.trim(),tag:$('#fTag').value.trim(),ts:Date.now()};
 if(!c.f||!c.b)return;uc.push(c);$('#fFront').value='';$('#fBack').value='';renderCards();
 try{if(db)await db.doc(CP+'/'+c.id).set(c);else localStorage.setItem(LUK,JSON.stringify(uc));setStatus('Card added')}catch(err){setStatus('Could not save the card')}
});
async function delCard(id){
 const i=uc.findIndex(x=>x.id===id);if(i<0)return;const[g]=uc.splice(i,1);delete srs['u-'+id];renderCards();
 try{if(db)await db.doc(CP+'/'+id).delete();else localStorage.setItem(LUK,JSON.stringify(uc));saveSrs();setStatus('Card deleted')}catch(err){uc.push(g);renderCards();setStatus('Could not delete')}
}

/* ---------- routing ---------- */
const VIEWS={overview:['v-overview','v-overview-today','v-overview2','v-overview3'],plan:['v-plan'],schools:['v-schools'],cases:['v-cases'],library:['v-library'],log:['v-log'],tracker:['v-tracker'],courses:['v-courses'],models:['v-models'],cards:['v-cards'],news:['v-news']};
function route(){
 let h=location.hash.slice(1);let target=null;
 if(h==='grades')h='tracker';
 if(/^school-\d+$/.test(h)){target=h;h='schools'}
 let course=null;if(/^course-[\w-]+$/.test(h)){course=h.slice(7);h='courses'}
 if(/^lg-[\w-]+$/.test(h)){target=h;h='cases'}
 if(h==='courses'){$('#courseGrid').hidden=!!course;$('#courseHead').hidden=!!course;$('#courseView').hidden=!course;if(course)renderCourse(course);else{openCourse=null;renderCourseGrid()}}
 if(h==='cards'&&!sess)renderCards();
 if(!VIEWS[h])h='overview';
 Object.entries(VIEWS).forEach(([k,ids])=>ids.forEach(id=>document.getElementById(id).hidden=k!==h));
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+h));
 if(target){const d=document.getElementById(target);if(d){d.open=true;d.scrollIntoView()}}else scrollTo(0,0);
}
addEventListener('hashchange',route);

addEventListener('claude:export',e=>{
 e.detail.setRows('#caseList',CASES.map(c=>({Case:c.n,Question:c.q,Area:c.t,Status:['Not started','Researching','Analysis written','Reviewed'][st.cases[c.id]|0],Notes:st.cn[c.id]||''})));
});

/* ---------- boot ---------- */
$('#lDate').value=today();$('#aDate').value=today();
renderStatic();renderExtra();renderAll();route();
function useLocal(){
 if(loaded)return;mode='Saved in this browser only';
 try{const s=JSON.parse(localStorage.getItem(LK)||'null');if(s)st=Object.assign(DEF(),s);log=JSON.parse(localStorage.getItem(LLK)||'[]');as=JSON.parse(localStorage.getItem(LAK)||'[]');srs=JSON.parse(localStorage.getItem(LSK)||'{}');uc=JSON.parse(localStorage.getItem(LUK)||'[]')}catch(e){}
 newsState='nodb';loaded=true;renderExtra();renderAll();route();setStatus(mode);
}
const fb=setTimeout(useLocal,15000);
(async()=>{
 try{
  const[d,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);
  if(u)u.me().then(m=>{const n=m&&m.name;if(n){$('#who').textContent='Signed in as '+n;$('#who').hidden=false}}).catch(()=>{});
  if(!d||!u){clearTimeout(fb);useLocal();return}
  const id=await u.id();if(!id){clearTimeout(fb);useLocal();return}
  if(loaded)return;
  P=`data/users/${id}/state`;LP=`data/users/${id}/lists/log`;AP=`data/users/${id}/lists/assess`;SP=`data/users/${id}/srs`;CP=`data/users/${id}/lists/cards`;
  const[s,ls,xs,ss,cs]=await Promise.all([d.doc(P).get(),d.collection(LP).get(),d.collection(AP).get(),d.doc(SP).get(),d.collection(CP).get()]);
  if(loaded)return;clearTimeout(fb);
  db=d;if(s.exists)st=Object.assign(DEF(),JSON.parse(JSON.stringify(s.data())));
  log=ls.docs.map(x=>({...x.data()}));as=xs.docs.map(x=>({...x.data()}));srs=ss.exists?JSON.parse(JSON.stringify(ss.data().c||{})):{};uc=cs.docs.map(x=>({...x.data()}));
  mode='Progress saved privately to your account';loaded=true;renderExtra();renderAll();route();setStatus(mode);
  d.collection('news').get().then(ns=>{news=ns.docs.map(x=>Object.assign({key:x.id},JSON.parse(JSON.stringify(x.data())))).filter(n=>n&&n.date).sort((a,b)=>b.date.localeCompare(a.date)||(a.origin==='auto')-(b.origin==='auto'));newsState='ok';renderNews();renderScore()}).catch(()=>{newsState='err';renderNews()});
 }catch(e){clearTimeout(fb);useLocal()}
})();
}
