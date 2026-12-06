import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clock3,
  Code2,
  Compass,
  Cpu,
  Flame,
  Gauge,
  GitBranch,
  Lock,
  Menu,
  Moon,
  Orbit,
  Play,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Trophy,
  Users,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

const STORAGE_KEY = 'ai-agi-learning-hub-v2'
const THEME_KEY = 'ai-agi-theme-v2'

const sectionMeta = [
  { id: 'what-is-ai', index: '01', kicker: 'FOUNDATIONS', title: 'What is AI?', short: 'The systems, data, and learning loops behind machine intelligence.', icon: Brain, accent: 'cyan', time: '12 min' },
  { id: 'what-is-agi', index: '02', kicker: 'THE FRONTIER', title: 'What is AGI?', short: 'How general intelligence differs from specialized capability.', icon: Orbit, accent: 'violet', time: '10 min' },
  { id: 'popular-models', index: '03', kicker: 'MODEL LAB', title: 'Popular AI models', short: 'GPT, Claude, Gemini, Grok, Manus, Llama, and more.', icon: Cpu, accent: 'lime', time: '15 min' },
  { id: 'comparisons', index: '04', kicker: 'FIELD GUIDE', title: 'Compare AI systems', short: 'Match capabilities, trade-offs, and use cases to the right tool.', icon: BarChart3, accent: 'orange', time: '8 min' },
  { id: 'future-trends', index: '05', kicker: 'HORIZON', title: 'Future trends', short: 'Agents, multimodality, efficiency, and responsible deployment.', icon: Radar, accent: 'rose', time: '11 min' },
]

const quizBank = {
  'what-is-ai': [
    { q: 'Which description best captures artificial intelligence?', options: ['A database that stores only labeled records', 'Technology that enables machines to perform tasks associated with human intelligence', 'A replacement for every human job', 'A single algorithm used for image recognition'], answer: 1, why: 'AI is the broad field of building systems that perceive, reason, learn, create, or act.' },
    { q: 'What makes machine learning different from traditional rule-based programming?', options: ['It never uses data', 'It learns patterns from examples instead of requiring every rule to be written explicitly', 'It only works on images', 'It cannot make predictions'], answer: 1, why: 'Machine learning fits patterns from data and uses them to predict or decide on new inputs.' },
    { q: 'Deep learning is best described as…', options: ['A spreadsheet technique', 'A subset of machine learning using multilayer neural networks', 'A type of search engine', 'A manual labeling workflow'], answer: 1, why: 'Deep learning uses neural networks with multiple processing layers to learn representations.' },
    { q: 'What is generative AI designed to do?', options: ['Only classify existing records', 'Create new content such as text, images, audio, video, or code', 'Turn off model safety controls', 'Store files without analyzing them'], answer: 1, why: 'Generative models learn patterns in data and synthesize new outputs from prompts.' },
    { q: 'Which sequence is a common lifecycle for a generative model?', options: ['Training → tuning → generation and evaluation', 'Printing → scanning → filing', 'Searching → deleting → rebooting', 'Labeling → encrypting → shutting down'], answer: 0, why: 'Foundation models are trained, adapted to tasks, then evaluated and refined during generation.' },
  ],
  'what-is-agi': [
    { q: 'What is the central idea behind AGI?', options: ['A calculator that does one task extremely well', 'A hypothetical system able to generalize across many intellectual tasks', 'A chatbot with a colorful interface', 'A database with more storage'], answer: 1, why: 'AGI refers to broad, flexible cognitive capability rather than a single narrow skill.' },
    { q: 'Why are current self-driving systems usually considered narrow AI?', options: ['They use no learning', 'Their competence is bounded to a specialized domain', 'They cannot use sensors', 'They are always offline'], answer: 1, why: 'Narrow systems may be superhuman in a defined task while lacking general transfer.' },
    { q: 'How does strong AI differ from AGI?', options: ['Strong AI emphasizes consciousness; AGI emphasizes general capability', 'Strong AI is always smaller', 'AGI is only about hardware', 'There is no difference in any definition'], answer: 0, why: 'The concepts overlap in some discussions, but consciousness and general competence are distinct claims.' },
    { q: 'What is artificial superintelligence?', options: ['Any system that passes a spelling test', 'A system whose capabilities vastly exceed human ability', 'A model with no training data', 'A narrow model that cannot outperform humans'], answer: 1, why: 'Superintelligence is about level of capability, and can theoretically be narrow or general.' },
    { q: 'Why is there no single accepted AGI test?', options: ['Intelligence is easy to define', 'Researchers disagree on which abilities, benchmarks, and forms of generality matter', 'Computers cannot be evaluated', 'AGI has already been formally certified'], answer: 1, why: 'AGI is a moving philosophical and engineering target involving transfer, autonomy, learning, and values.' },
  ],
  'popular-models': [
    { q: 'What does GPT stand for?', options: ['General Processing Terminal', 'Generative Pre-trained Transformer', 'Graph Prediction Tool', 'Guided Prompt Tuner'], answer: 1, why: 'GPT names a family of generative language models built with Transformer architectures.' },
    { q: 'Which model family is developed by Anthropic?', options: ['Claude', 'Gemini', 'Grok', 'Llama'], answer: 0, why: 'Claude is Anthropic’s family of language and multimodal models.' },
    { q: 'What is a well-known differentiator of Grok?', options: ['It only runs on calculators', 'Its product emphasizes real-time information and an outspoken personality', 'It cannot write code', 'It is a diffusion-only image model'], answer: 1, why: 'Grok is associated with xAI and live information access, especially through the X ecosystem.' },
    { q: 'What is notable about Gemini?', options: ['It is designed for multimodal reasoning across text, images, audio, video, and code', 'It only predicts weather', 'It is not a neural model', 'It is a physical robot'], answer: 0, why: 'Google DeepMind positions Gemini as a multimodal model family with different size and speed tiers.' },
    { q: 'What best describes Manus in this learning hub?', options: ['A single static classifier', 'An agentic system that plans, uses tools, and carries out multi-step tasks', 'A graphics card', 'A programming language'], answer: 1, why: 'Manus represents the shift from chat responses toward tool-using, action-oriented agents.' },
  ],
  comparisons: [
    { q: 'Which model is most associated with the Claude brand?', options: ['Anthropic', 'xAI', 'Google DeepMind', 'Meta'], answer: 0, why: 'Claude is Anthropic’s assistant and model family.' },
    { q: 'Why should benchmark scores not be treated as the only way to choose a model?', options: ['Benchmarks never measure anything', 'Real-world fit also depends on latency, cost, context, tools, reliability, and safety', 'All models have identical capabilities', 'Users cannot test outputs'], answer: 1, why: 'A practical choice balances capability with constraints and the actual workflow.' },
    { q: 'Which scenario most clearly favors a model with live search or current-data tools?', options: ['Explaining a timeless algebra concept', 'Checking today’s breaking news or prices', 'Generating a static icon', 'Counting words in a local file'], answer: 1, why: 'Current facts change, so retrieval and source freshness matter.' },
    { q: 'What is multimodality?', options: ['A model using several programming languages', 'A system that can process more than one data modality, such as text and images', 'A model with many user accounts', 'A system that only reads text'], answer: 1, why: 'Multimodal systems connect signals such as language, vision, audio, and video.' },
    { q: 'What is the most responsible comparison habit?', options: ['Declare one universal winner', 'Match the system to the task and verify important outputs', 'Trust the most expensive model automatically', 'Ignore privacy and data controls'], answer: 1, why: 'Model selection is contextual, and human review remains important for high-stakes work.' },
  ],
  'future-trends': [
    { q: 'Why are smaller models becoming important?', options: ['They can be faster, cheaper, and easier to run on devices or at scale', 'They always know more facts', 'They require unlimited compute', 'They cannot be fine-tuned'], answer: 0, why: 'Efficiency expands where models can run and lowers the cost of useful inference.' },
    { q: 'What is an AI agent?', options: ['A system that can pursue a goal through planning, tool use, and feedback', 'A static image file', 'A model with no inputs', 'A password manager only'], answer: 0, why: 'Agents add an action loop around a model: observe, plan, act, and evaluate.' },
    { q: 'What does multimodal AI enable?', options: ['Richer interactions across text, voice, images, video, and other signals', 'Only faster typing', 'Removal of all uncertainty', 'A system without data'], answer: 0, why: 'Multimodality brings more context into understanding and generation.' },
    { q: 'Why is governance part of AI progress?', options: ['Powerful systems create questions about fairness, privacy, accountability, safety, and labor', 'Governance makes models stop learning', 'Governance only applies to games', 'It eliminates the need for testing'], answer: 0, why: 'Responsible deployment requires policies, evaluations, monitoring, and clear accountability.' },
    { q: 'What is a realistic way to think about AI predictions?', options: ['They are guarantees', 'They are scenarios shaped by technical progress, adoption, economics, and governance', 'They never change', 'They can be known with perfect certainty'], answer: 1, why: 'Forecasts are useful for planning, but uncertainty and feedback loops matter.' },
  ],
}

const modelCards = [
  { name: 'GPT', maker: 'OpenAI', tag: 'Generalist', color: 'cyan', summary: 'A broad family of generative Transformer models used for language, reasoning, coding, multimodal interaction, and creative work.', strengths: ['Versatile assistant workflows', 'Strong ecosystem and tool integrations', 'Text, vision, and creative generation'], best: 'Everyday assistance, writing, code, and broad exploration' },
  { name: 'Claude', maker: 'Anthropic', tag: 'Reasoning partner', color: 'violet', summary: 'Anthropic’s model family, built around helpfulness, careful behavior, long-form analysis, coding, and document work.', strengths: ['Detailed analysis and long context', 'Professional writing and coding', 'Safety-minded interaction design'], best: 'Deep work, code review, and high-context documents' },
  { name: 'Gemini', maker: 'Google DeepMind', tag: 'Multimodal', color: 'blue', summary: 'A multimodal model family designed to reason across text, images, audio, video, and code with multiple performance tiers.', strengths: ['Cross-modal understanding', 'Fast and advanced model tiers', 'Google ecosystem connections'], best: 'Multimodal tasks, research, and product integration' },
  { name: 'Grok', maker: 'xAI', tag: 'Live signal', color: 'orange', summary: 'An assistant with a distinct voice and a strong emphasis on live information, search, coding, and current conversations.', strengths: ['Real-time information workflows', 'Distinctive conversational style', 'Current-events exploration'], best: 'Fresh context, trends, and fast-moving topics' },
  { name: 'Manus', maker: 'Manus', tag: 'Agentic', color: 'lime', summary: 'An action-oriented general agent that bridges reasoning and execution by planning, using tools, and completing multi-step tasks.', strengths: ['Goal decomposition and planning', 'Tool use and browser workflows', 'Deliverable-oriented execution'], best: 'Research, automation, and end-to-end projects' },
  { name: 'Llama', maker: 'Meta', tag: 'Open ecosystem', color: 'pink', summary: 'A widely adopted family of open-weight language models that supports local experimentation, customization, and research.', strengths: ['Flexible deployment choices', 'Community experimentation', 'Customization and fine-tuning'], best: 'Builders who need control over hosting or adaptation' },
]

const challengeBank = [
  { id: 'prompt-anatomy', title: 'Prompt anatomy', type: 'Micro-lesson', difficulty: 'Beginner', topic: 'Prompting', points: 25, description: 'Rewrite a vague request by adding a role, goal, context, constraints, and output format.' },
  { id: 'model-match', title: 'Model matchmaker', type: 'Scenario', difficulty: 'Beginner', topic: 'Models', points: 30, description: 'Choose a model profile for a current-events brief, a long code review, and an offline prototype.' },
  { id: 'agent-loop', title: 'Design an agent loop', type: 'Project', difficulty: 'Intermediate', topic: 'Agents', points: 50, description: 'Sketch observe → plan → act → verify for a research assistant that must cite its sources.' },
  { id: 'bias-audit', title: 'Bias audit', type: 'Critical thinking', difficulty: 'Intermediate', topic: 'Safety', points: 45, description: 'List three ways a hiring assistant could fail and one evaluation for each risk.' },
  { id: 'future-brief', title: '2030 signal brief', type: 'Research', difficulty: 'Advanced', topic: 'Futures', points: 70, description: 'Write a one-page forecast with two plausible scenarios and the assumptions behind them.' },
]

const initialProgress = {
  completedSections: [],
  quizScores: {},
  quizAttempts: {},
  totalPoints: 0,
  streak: 0,
  lastVisit: null,
  roadmapDone: [],
  challengesDone: [],
  badges: [],
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function dateDiff(a, b) {
  if (!a || !b) return 99
  const one = new Date(`${a}T00:00:00`)
  const two = new Date(`${b}T00:00:00`)
  return Math.round((two - one) / 86400000)
}

function readStoredProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    return { ...initialProgress, ...(saved || {}) }
  } catch {
    return initialProgress
  }
}

function IconBadge({ icon: Icon, label, tone = 'cyan' }) {
  return <div className={`icon-badge tone-${tone}`}><Icon size={16} /><span>{label}</span></div>
}

function SectionCard({ section, locked, completed, score, onClick }) {
  const Icon = section.icon
  return (
    <button className={`section-card tone-${section.accent} ${locked ? 'is-locked' : ''} ${completed ? 'is-complete' : ''}`} onClick={onClick} disabled={locked}>
      <div className="section-card-top"><span>{section.index} / {section.kicker}</span>{locked ? <Lock size={15} /> : completed ? <CheckCircle2 size={16} /> : <ArrowRight size={16} />}</div>
      <div className="section-icon"><Icon size={25} /></div>
      <h3>{section.title}</h3>
      <p>{section.short}</p>
      <div className="section-card-foot"><span><Clock3 size={14} /> {section.time}</span>{score ? <strong>{score}% passed</strong> : <span>{locked ? 'Pass the previous quiz' : 'Open lesson'}</span>}</div>
    </button>
  )
}

function AIStackGraphic() {
  return (
    <svg className="ai-stack-svg" viewBox="0 0 620 360" role="img" aria-label="Nested layers showing AI, machine learning, deep learning, and generative AI">
      <defs><linearGradient id="stackCyan" x1="0" x2="1"><stop stopColor="#54e7ff" /><stop offset="1" stopColor="#8276ff" /></linearGradient><linearGradient id="stackPink" x1="0" x2="1"><stop stopColor="#ff71c8" /><stop offset="1" stopColor="#ff9d5c" /></linearGradient></defs>
      <rect x="22" y="20" width="576" height="310" rx="28" fill="none" stroke="url(#stackCyan)" strokeWidth="2" opacity=".45" />
      <rect x="58" y="55" width="504" height="240" rx="24" fill="none" stroke="#65d9e8" strokeWidth="2" opacity=".55" />
      <rect x="96" y="90" width="428" height="170" rx="21" fill="none" stroke="#9286ff" strokeWidth="2" opacity=".7" />
      <rect x="134" y="125" width="352" height="100" rx="18" fill="rgba(255,255,255,.045)" stroke="url(#stackPink)" strokeWidth="2" />
      <g fill="#b8f7ff"><circle cx="182" cy="175" r="5"/><circle cx="216" cy="150" r="4"/><circle cx="235" cy="194" r="4"/><circle cx="273" cy="164" r="5"/><circle cx="311" cy="192" r="4"/><circle cx="346" cy="154" r="5"/><circle cx="380" cy="187" r="4"/><circle cx="420" cy="160" r="5"/></g>
      <path d="M182 175 L216 150 L235 194 L273 164 L311 192 L346 154 L380 187 L420 160" fill="none" stroke="#b8f7ff" strokeWidth="2" opacity=".8" />
      <g fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700"><text x="44" y="48" fill="#80ecff">ARTIFICIAL INTELLIGENCE</text><text x="80" y="82" fill="#a7e9ee">MACHINE LEARNING</text><text x="118" y="117" fill="#bbb5ff">DEEP LEARNING</text><text x="155" y="155" fill="#ff9dcc">GENERATIVE MODELS</text></g>
      <g fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#8aa9bb"><text x="44" y="316">perceive</text><text x="155" y="316">learn</text><text x="268" y="316">represent</text><text x="395" y="316">create</text><text x="512" y="316">act</text></g>
    </svg>
  )
}

function ComparisonChart() {
  const rows = [
    { label: 'General reasoning', values: [92, 90, 89, 86, 88] },
    { label: 'Multimodal context', values: [90, 88, 95, 78, 84] },
    { label: 'Live information', values: [82, 72, 76, 94, 80] },
    { label: 'Tool use / agency', values: [88, 84, 86, 82, 96] },
    { label: 'Local control', values: [55, 60, 58, 52, 76] },
  ]
  const names = ['GPT', 'Claude', 'Gemini', 'Grok', 'Manus']
  return <div className="comparison-chart"><div className="chart-legend">{names.map((name, i) => <span key={name}><i className={`legend-dot c${i}`} />{name}</span>)}</div>{rows.map(row => <div className="chart-row" key={row.label}><div className="chart-label">{row.label}</div><div className="chart-bars">{row.values.map((value, i) => <div className={`bar c${i}`} style={{ width: `${value}%` }} key={`${row.label}-${i}`}><span>{value}</span></div>)}</div></div>)}</div>
}

function LessonBody({ id }) {
  if (id === 'what-is-ai') return <>
    <div className="lesson-lead">AI is not one algorithm. It is a field of methods for making machines <em>perceive, learn, reason, create, and act</em> in ways that are useful for a goal.</div>
    <div className="lesson-grid two"><article><p>Traditional software is written as an explicit sequence of instructions. AI systems still run on code, but many of their rules are learned from examples rather than authored line by line. A model maps inputs to outputs, and its quality depends on its data, objective, architecture, evaluation, and the environment where it is used.</p><p>That means “intelligent” behavior is often narrower than it looks. A system can identify tumors in scans, recommend a song, or generate a paragraph without possessing common sense, consciousness, or a general understanding of the world.</p></article><aside className="callout"><Sparkles size={18} /><div><strong>Core idea</strong><p>AI is best understood as a capability stack: data and compute make learning possible; models compress patterns; products wrap models with context, tools, and guardrails.</p></div></aside></div>
    <h3>From data to decisions</h3><div className="process-strip"><div><b>01</b><span>Collect signals</span><small>images, language, clicks, sensors</small></div><div><b>02</b><span>Learn patterns</span><small>fit parameters to examples</small></div><div><b>03</b><span>Infer</span><small>predict or generate from new input</small></div><div><b>04</b><span>Evaluate</span><small>measure quality, risk, and drift</small></div></div>
    <h3>Machine learning, deep learning, and generative AI</h3><p>Machine learning is a subset of AI in which a model learns statistical relationships from data. Supervised learning uses labeled examples; unsupervised learning finds structure without target labels; self-supervised learning creates learning signals from the data itself; and reinforcement learning uses rewards and feedback from an environment.</p><p>Deep learning uses multilayer neural networks to learn increasingly abstract representations. Transformer architectures became especially important for language and multimodal systems because attention lets the network weigh relationships across a sequence. Diffusion models are widely used for generation by learning how to reverse a controlled noising process.</p><div className="visual-card"><AIStackGraphic /><div className="visual-caption"><span className="eyebrow">THE CAPABILITY STACK</span><p>Generative AI sits inside deep learning, which sits inside machine learning, which sits inside the wider field of AI.</p></div></div>
    <h3>Why outputs can be impressive—and wrong</h3><p>Generative models produce likely continuations, not guaranteed truth. They can hallucinate citations, misread ambiguous prompts, inherit bias from data, or fail when a task requires fresh information. Good practice is to give clear context, ask for uncertainty, verify consequential claims, and keep a human accountable for decisions.</p>
  </>
  if (id === 'what-is-agi') return <>
    <div className="lesson-lead">AGI is a hypothesis about <em>generality</em>: a machine that can learn, transfer, and execute a wide range of intellectual tasks rather than excelling in only one domain.</div>
    <div className="lesson-grid two"><article><p>Today’s systems can be broad in interface while still being narrow in underlying competence. A language model may write an essay, explain code, and plan a trip, yet struggle with durable memory, physical grounding, robust long-horizon planning, or reliable transfer to an unfamiliar setting.</p><p>AGI has no universally accepted checklist. Proposed criteria include human-level performance across cognitive tasks, rapid learning of new tasks, flexible adaptation, autonomy, and the ability to create economically valuable work.</p></article><aside className="callout violet"><Orbit size={18} /><div><strong>Important distinction</strong><p>AGI is about breadth and transfer. Superintelligence is about exceeding human capability. Consciousness is a separate philosophical claim.</p></div></aside></div>
    <h3>Narrow AI → general capability</h3><div className="spectrum"><div className="spectrum-node"><span>01</span><strong>Narrow systems</strong><small>specialized skill, fixed task boundary</small></div><div className="spectrum-line"/><div className="spectrum-node active"><span>02</span><strong>General-purpose models</strong><small>many tasks through language, vision, and tools</small></div><div className="spectrum-line dashed"/><div className="spectrum-node future"><span>03</span><strong>AGI hypothesis</strong><small>robust transfer across open-ended domains</small></div></div>
    <h3>What would researchers need to demonstrate?</h3><div className="metric-grid"><div><Gauge size={18}/><strong>Robustness</strong><p>Works outside curated prompts and familiar distributions.</p></div><div><GitBranch size={18}/><strong>Transfer</strong><p>Applies learned concepts to genuinely new tasks.</p></div><div><Target size={18}/><strong>Agency</strong><p>Plans and revises over long horizons without losing the goal.</p></div><div><ShieldCheck size={18}/><strong>Alignment</strong><p>Acts within human-approved constraints and values.</p></div></div>
    <h3>Why the debate matters</h3><p>AGI discussions influence research priorities, safety work, labor expectations, public policy, and investment. They also shape how products are described. A system can be extremely useful without being AGI, and a system that appears fluent may still need scaffolding, tools, and supervision. The productive question is not only “is it AGI?” but “what can it reliably do, under what conditions, and with what safeguards?”</p>
  </>
  if (id === 'popular-models') return <>
    <div className="lesson-lead">Model names are shorthand for different training choices, product ecosystems, and interaction styles. The best model depends on your task, constraints, and tolerance for uncertainty.</div>
    <p>Large language models learn from huge corpora by predicting tokens and then are adapted with instruction tuning, preference optimization, tool-use training, and safety evaluations. Product assistants add system prompts, retrieval, memory, browsing, code execution, vision, or automation around the underlying model.</p><div className="model-grid">{modelCards.map(model => <article className={`model-card model-${model.color}`} key={model.name}><div className="model-top"><div className="model-mark">{model.name.slice(0, 1)}</div><span>{model.tag}</span></div><h3>{model.name}</h3><small>{model.maker}</small><p>{model.summary}</p><ul>{model.strengths.map(x => <li key={x}><Check size={14}/>{x}</li>)}</ul><div className="model-best"><span>BEST FIT</span><strong>{model.best}</strong></div></article>)}</div>
    <div className="callout lime"><Users size={18}/><div><strong>Think in systems, not mascots</strong><p>“GPT,” “Claude,” “Gemini,” “Grok,” “Manus,” and “Llama” are evolving families and products. Capabilities vary by version, plan, context window, tools, and date—so check the specific model and evaluate on your own workflow.</p></div></div>
  </>
  if (id === 'comparisons') return <>
    <div className="lesson-lead">Comparison is a decision problem, not a popularity contest. Start with the job to be done, then compare quality, latency, cost, context, tools, privacy, and failure modes.</div>
    <div className="visual-card chart-card"><div className="visual-caption"><span className="eyebrow">ILLUSTRATIVE SCORECARD</span><p>Relative teaching scores for discussion—not a universal benchmark. Higher bars mean stronger fit for the dimension.</p></div><ComparisonChart /></div>
    <h3>How to choose a system</h3><div className="decision-grid"><div><span>01</span><strong>Define the output</strong><p>What must be produced: an answer, draft, code patch, action, or decision support?</p></div><div><span>02</span><strong>Set the constraints</strong><p>Need live data, private processing, low latency, long context, or low cost?</p></div><div><span>03</span><strong>Test representative cases</strong><p>Use a small evaluation set with success criteria and examples of unacceptable failure.</p></div><div><span>04</span><strong>Design the review loop</strong><p>Decide what the system may do automatically and where a human must approve.</p></div></div>
    <h3>Typical fit by scenario</h3><div className="scenario-table"><div className="table-head"><span>Scenario</span><span>Useful emphasis</span><span>Watch for</span></div>{[['Current-events brief','fresh retrieval + citations','source quality and time sensitivity'],['Long document synthesis','context + careful structure','omissions and unsupported claims'],['Coding workflow','reasoning + tool use','security, tests, hidden dependencies'],['Local prototype','deployment control + efficiency','quality gap and maintenance burden'],['End-to-end project','planning + execution + verification','permissions and irreversible actions']].map(row => <div className="table-row" key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span><span>{row[2]}</span></div>)}</div>
  </>
  return <>
    <div className="lesson-lead">The next wave of AI is less about a single magical model and more about <em>systems that are efficient, multimodal, agentic, and accountable.</em></div>
    <div className="trend-grid"><article><span>01</span><h3>Smaller, smarter models</h3><p>Distillation, quantization, sparse architectures, and better chips will make useful models cheaper to run in the cloud and on devices.</p></article><article><span>02</span><h3>Agentic workflows</h3><p>Assistants will move from answering to acting: planning, calling tools, observing results, and asking for approval at the right moments.</p></article><article><span>03</span><h3>Multimodal by default</h3><p>Text, voice, vision, video, and sensor streams will become a single interaction surface for richer context.</p></article><article><span>04</span><h3>Open and specialized ecosystems</h3><p>Open-weight models, domain tuning, retrieval, and modular APIs will let teams build for specific needs.</p></article><article><span>05</span><h3>Evaluation as infrastructure</h3><p>Teams will monitor quality, cost, latency, fairness, privacy, and drift continuously instead of testing only at launch.</p></article><article><span>06</span><h3>Governance and provenance</h3><p>Clear accountability, content provenance, privacy controls, and policy will be part of product design.</p></article></div>
    <h3>Signals to watch</h3><div className="signal-list"><div><Zap size={17}/><span><strong>Inference efficiency</strong> More capability per watt and per dollar.</span></div><div><Code2 size={17}/><span><strong>Developer agents</strong> Models that test, debug, and ship within constrained environments.</span></div><div><ShieldCheck size={17}/><span><strong>Trust tooling</strong> Better citations, provenance, red-teaming, and access controls.</span></div><div><Orbit size={17}/><span><strong>Human-AI collaboration</strong> Interfaces built around review, delegation, and learning.</span></div></div>
    <div className="callout rose"><CircleHelp size={18}/><div><strong>Keep the forecast humble</strong><p>Predictions are scenarios, not promises. Technical breakthroughs interact with economics, regulation, public trust, and the pace at which people adopt new workflows.</p></div></div>
  </>
}

function QuizView({ section, onBack, onPass, onAttempt, previousScore }) {
  const questions = quizBank[section.id]
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(null)
  const [current, setCurrent] = useState(0)
  const complete = submitted && score >= 80
  const didPass = useRef(false)
  const choose = (index) => { if (!submitted) setAnswers(prev => ({ ...prev, [current]: index })) }
  const submit = () => { const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0); const nextScore = Math.round(correct / questions.length * 100); setScore(nextScore); setSubmitted(true); onAttempt(section.id, nextScore) }
  const retry = () => { setAnswers({}); setSubmitted(false); setScore(null); setCurrent(0) }
  useEffect(() => { if (complete && !didPass.current) { didPass.current = true; onPass(section.id, score) } }, [complete, onPass, score, section.id])
  const q = questions[current]
  return <div className="page-wrap quiz-page"><button className="back-button" onClick={onBack}><ArrowLeft size={16}/> Back to lesson</button><div className="quiz-shell"><div className="quiz-head"><div><span className="eyebrow">KNOWLEDGE CHECK / {section.index}</span><h1>{section.title} quiz</h1><p>Pass with 4 out of 5 correct. Your progress is saved locally.</p></div><div className="quiz-score-ring"><span>{submitted ? `${score}%` : `${current + 1}/5`}</span><small>{submitted ? (complete ? 'PASSED' : 'RETRY') : 'PROGRESS'}</small></div></div><div className="quiz-progress"><div style={{ width: `${((current + 1) / 5) * 100}%` }}/></div><div className="quiz-question"><div className="question-number">0{current + 1}</div><h2>{q.q}</h2><div className="answer-list">{q.options.map((option, i) => <button className={`answer-option ${answers[current] === i ? 'selected' : ''} ${submitted && i === q.answer ? 'correct' : ''} ${submitted && answers[current] === i && i !== q.answer ? 'incorrect' : ''}`} key={option} onClick={() => choose(i)} disabled={submitted}><span className="answer-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span>{submitted && i === q.answer && <CheckCircle2 size={18}/>}</button>)}</div>{submitted && <div className={`answer-feedback ${answers[current] === q.answer ? 'good' : 'bad'}`}><strong>{answers[current] === q.answer ? 'Correct.' : 'Review this one.'}</strong><span>{q.why}</span></div>}{submitted && <div className="answer-key"><strong>Answer key</strong><div>{questions.map((question, index) => <span key={question.q}><b>0{index + 1}</b> {String.fromCharCode(65 + question.answer)} · {question.options[question.answer]}</span>)}</div></div>}</div><div className="quiz-actions">{submitted && !complete ? <button className="primary-button" onClick={retry}><Zap size={16}/> Retry quiz</button> : !submitted && current < 4 ? <button className="primary-button" onClick={() => setCurrent(current + 1)} disabled={answers[current] === undefined}>Next question <ArrowRight size={16}/></button> : !submitted ? <button className="primary-button" onClick={submit} disabled={answers[current] === undefined}>Submit answers <Check size={16}/></button> : <button className="primary-button" onClick={onBack}>{complete ? 'Continue learning' : 'Back to lesson'} <ArrowRight size={16}/></button>}<div className="quiz-dots">{questions.map((_, i) => <button key={i} className={`${i === current ? 'active' : ''} ${answers[i] !== undefined ? 'filled' : ''}`} onClick={() => !submitted && setCurrent(i)} aria-label={`Question ${i + 1}`}/>)}</div></div>{submitted && <div className={`quiz-result ${complete ? 'pass' : 'fail'}`}><div className="result-icon">{complete ? <Trophy size={22}/> : <Target size={22}/>}</div><div><strong>{complete ? 'Section unlocked.' : 'You are close.'}</strong><p>{complete ? `You scored ${score}%. The next lesson is now available.` : `You scored ${score}%. A score of 80% unlocks the next section.`}</p></div></div>}</div></div>
}

function Roadmap({ progress, toggleRoadmap }) {
  const levels = [{ name: 'Beginner', tone: 'cyan', items: ['AI vocabulary', 'Machine learning loop', 'Prompt anatomy'] }, { name: 'Intermediate', tone: 'violet', items: ['Neural networks', 'Model evaluation', 'Agent design'] }, { name: 'Advanced', tone: 'orange', items: ['Alignment & governance', 'Build a grounded system', 'Research a frontier question'] }]
  return <section className="roadmap-panel"><div className="section-heading"><div><span className="eyebrow">YOUR NAVIGATION MAP</span><h2>Roadmap to AI fluency</h2><p>A guided path from first principles to responsible system design.</p></div><IconBadge icon={GitBranch} label={`${progress.roadmapDone.length}/9 complete`} tone="violet" /></div><div className="roadmap"><div className="roadmap-track"/>{levels.map(level => <div className={`roadmap-level tone-${level.tone}`} key={level.name}><div className="level-label"><span>{level.name}</span><small>{level.name === 'Beginner' ? 'START HERE' : level.name === 'Intermediate' ? 'BUILD DEPTH' : 'THINK AHEAD'}</small></div><div className="roadmap-items">{level.items.map(item => { const key = `${level.name}-${item}`; const done = progress.roadmapDone.includes(key); return <button key={item} className={`roadmap-item ${done ? 'done' : ''}`} onClick={() => toggleRoadmap(key)}><span className="roadmap-check">{done ? <Check size={13}/> : <span/>}</span><span>{item}</span></button> })}</div></div>)}</div></section>
}

function ChallengePanel({ progress, onCompleteChallenge }) {
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Beginner', 'Intermediate', 'Advanced']
  const challenges = challengeBank.filter(c => filter === 'All' || c.difficulty === filter)
  return <section className="challenge-panel"><div className="section-heading"><div><span className="eyebrow">DAILY PRACTICE / {todayKey()}</span><h2>Challenges that compound</h2><p>Short reps turn concepts into durable intuition.</p></div><IconBadge icon={Flame} label={`${progress.streak} day streak`} tone="orange" /></div><div className="filter-row">{filters.map(f => <button className={filter === f ? 'active' : ''} key={f} onClick={() => setFilter(f)}>{f}</button>)}</div><div className="challenge-grid">{challenges.map(challenge => { const done = progress.challengesDone.includes(challenge.id); return <article className={`challenge-card ${done ? 'done' : ''}`} key={challenge.id}><div className="challenge-top"><span className={`difficulty ${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty}</span><span>+{challenge.points} pts</span></div><h3>{challenge.title}</h3><div className="challenge-meta"><span>{challenge.type}</span><span>{challenge.topic}</span></div><p>{challenge.description}</p><button className={done ? 'completed-button' : 'secondary-button'} onClick={() => onCompleteChallenge(challenge)}>{done ? <><CheckCircle2 size={15}/> Completed</> : <><Play size={15}/> Mark complete</>}</button></article> })}</div></section>
}

function CursorBots() {
  const cursorRef = useRef(null)
  const backgroundRef = useRef(null)
  const target = useRef({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 })
  const position = useRef({ x: target.current.x, y: target.current.y })
  useEffect(() => {
    const move = e => { target.current = { x: e.clientX, y: e.clientY } }
    const down = () => { cursorRef.current?.classList.add('clicked'); window.setTimeout(() => cursorRef.current?.classList.remove('clicked'), 260) }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    let raf
    const loop = () => {
      position.current.x += (target.current.x - position.current.x) * .16
      position.current.y += (target.current.y - position.current.y) * .16
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${position.current.x + 12}px, ${position.current.y + 12}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down) }
  }, [])
  useEffect(() => {
    let raf; let t = 0
    const loop = () => {
      t += .007
      const x = Math.max(44, Math.min(window.innerWidth - 44, window.innerWidth * .82 + Math.sin(t) * Math.min(120, window.innerWidth * .1)))
      const y = Math.max(110, Math.min(window.innerHeight - 100, window.innerHeight * .62 + Math.cos(t * 1.4) * Math.min(100, window.innerHeight * .12)))
      if (backgroundRef.current) {
        backgroundRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${Math.cos(t) < 0 ? -1 : 1})`
        const distance = Math.hypot(x - position.current.x, y - position.current.y)
        backgroundRef.current.classList.toggle('near', distance < 145)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <><div ref={cursorRef} className="cursor-bot"><div className="bot-orb"><span/><span/></div></div><div ref={backgroundRef} className="background-bot"><div className="runner-shadow"/><div className="runner-body"><div className="runner-eye"/><div className="runner-panel"/><div className="runner-leg one"/><div className="runner-leg two"/><div className="runner-arm"/></div></div></>
}

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(THEME_KEY) !== 'light')
  const [progress, setProgress] = useState(readStoredProgress)
  const [view, setView] = useState('home')
  const [activeSectionId, setActiveSectionId] = useState('what-is-ai')
  const [search, setSearch] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [toast, setToast] = useState(null)
  const activeSection = sectionMeta.find(section => section.id === activeSectionId) || sectionMeta[0]
  const nextSection = sectionMeta[sectionMeta.findIndex(s => s.id === activeSectionId) + 1]
  const passedCount = progress.completedSections.length
  const totalProgress = Math.round((passedCount / sectionMeta.length) * 100)

  useEffect(() => { document.documentElement.classList.toggle('dark', darkMode); localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light') }, [darkMode])
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)) }, [progress])
  useEffect(() => { const today = todayKey(); if (progress.lastVisit !== today) { const gap = dateDiff(progress.lastVisit, today); setProgress(prev => ({ ...prev, streak: gap === 1 ? prev.streak + 1 : prev.lastVisit ? 1 : 1, lastVisit: today })) } }, [progress.lastVisit])
  useEffect(() => { if (toast) { const id = window.setTimeout(() => setToast(null), 3000); return () => window.clearTimeout(id) } }, [toast])

  const locked = id => { const index = sectionMeta.findIndex(s => s.id === id); return index > 0 && !progress.completedSections.includes(sectionMeta[index - 1].id) }
  const goLesson = id => { if (locked(id)) { setToast('Pass the previous quiz to unlock this lesson.'); return } setActiveSectionId(id); setView('lesson'); setMobileMenu(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const goQuiz = id => { if (locked(id)) { setToast('This section is still locked.'); return } setActiveSectionId(id); setView('quiz'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const onAttempt = (id, score) => { setProgress(prev => ({ ...prev, quizAttempts: { ...prev.quizAttempts, [id]: (prev.quizAttempts[id] || 0) + 1 }, quizScores: score >= 80 ? { ...prev.quizScores, [id]: score } : prev.quizScores })) }
  const onPass = (id, score) => { setProgress(prev => ({ ...prev, completedSections: prev.completedSections.includes(id) ? prev.completedSections : [...prev.completedSections, id], quizScores: { ...prev.quizScores, [id]: score }, totalPoints: prev.totalPoints + (prev.completedSections.includes(id) ? 0 : 100), badges: prev.badges.includes('quiz-master') || prev.completedSections.length < 4 ? prev.badges : [...prev.badges, 'quiz-master'] })) }
  const completeChallenge = challenge => { if (progress.challengesDone.includes(challenge.id)) { setToast('Already completed. Keep the streak alive tomorrow.'); return } setProgress(prev => ({ ...prev, challengesDone: [...prev.challengesDone, challenge.id], totalPoints: prev.totalPoints + challenge.points, badges: prev.badges.includes('challenge-runner') ? prev.badges : [...prev.badges, 'challenge-runner'] })); setToast(`Challenge complete +${challenge.points} points`) }
  const toggleRoadmap = key => setProgress(prev => { const roadmapDone = prev.roadmapDone.includes(key) ? prev.roadmapDone.filter(item => item !== key) : [...prev.roadmapDone, key]; const badges = roadmapDone.length >= 5 && !prev.badges.includes('roadmap-builder') ? [...prev.badges, 'roadmap-builder'] : prev.badges; return { ...prev, roadmapDone, badges } })
  const searchResults = useMemo(() => { const term = search.trim().toLowerCase(); return term ? sectionMeta.filter(s => `${s.title} ${s.short} ${s.kicker}`.toLowerCase().includes(term)) : [] }, [search])
  const badges = [{ id: 'quiz-master', name: 'Quiz master', icon: Trophy, text: 'Pass 5 gated quizzes' }, { id: 'challenge-runner', name: 'Challenge runner', icon: Zap, text: 'Complete a daily challenge' }, { id: 'roadmap-builder', name: 'Pathfinder', icon: Compass, text: 'Mark 5 roadmap items' }]
  const renderHome = () => <>
    <section className="hero"><div className="hero-copy"><div className="status-line"><span className="status-dot"/> LEARNING SYSTEM ONLINE <span className="mono">v2.0 / LOCAL-FIRST</span></div><h1>Build a better mental model of <span>AI.</span></h1><p>From machine learning foundations to AGI, model choice, and agentic futures. Learn in focused missions, prove comprehension, and keep your momentum.</p><div className="hero-actions"><button className="primary-button" onClick={() => goLesson(progress.completedSections.length ? nextSection?.id || 'what-is-ai' : 'what-is-ai')}><Play size={16}/> {progress.completedSections.length ? 'Continue path' : 'Start the path'}</button><button className="ghost-button" onClick={() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })}><GitBranch size={16}/> View roadmap</button></div><div className="hero-micro"><span><ShieldCheck size={14}/> 5 gated quizzes</span><span><Zap size={14}/> Local progress</span><span><Sparkles size={14}/> Built for curiosity</span></div></div><div className="hero-visual"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="core-orb"><Brain size={52}/><span>AI</span></div><div className="orbit-node node-a">DATA</div><div className="orbit-node node-b">AGENT</div><div className="orbit-node node-c">AGI?</div><div className="scanline"/></div></section>
    <section className="stats-strip"><div><span>01</span><strong>{passedCount}/5</strong><small>missions passed</small></div><div><span>02</span><strong>{totalProgress}%</strong><small>path progress</small></div><div><span>03</span><strong>{progress.streak}</strong><small>day streak</small></div><div><span>04</span><strong>{progress.totalPoints}</strong><small>signal points</small></div></section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">THE CURRICULUM</span><h2>Five missions. One connected picture.</h2><p>Each lesson ends in a five-question knowledge check. Pass at 80% to open the next layer.</p></div><span className="heading-note"><Lock size={14}/> sequential unlocks</span></div><div className="section-grid">{sectionMeta.map(s => <SectionCard key={s.id} section={s} locked={locked(s.id)} completed={progress.completedSections.includes(s.id)} score={progress.quizScores[s.id]} onClick={() => goLesson(s.id)} />)}</div></section>
    <div className="home-split"><Roadmap progress={progress} toggleRoadmap={toggleRoadmap}/><div className="progress-card"><div className="section-heading compact"><div><span className="eyebrow">SYSTEM STATUS</span><h2>Your learning signal</h2></div><Target size={20}/></div><div className="progress-meter"><div className="meter-value">{totalProgress}<small>%</small></div><div className="meter-track"><span style={{ width: `${totalProgress}%` }}/></div><p>{passedCount === 0 ? 'Begin with the foundations mission.' : passedCount === 5 ? 'All missions complete. Keep exploring.' : `${5 - passedCount} mission${5 - passedCount === 1 ? '' : 's'} remaining on the core path.`}</p></div><div className="mini-list"><div><CheckCircle2 size={16}/><span>Quizzes passed</span><b>{Object.keys(progress.quizScores).length}</b></div><div><Award size={16}/><span>Badges earned</span><b>{progress.badges.length}</b></div><div><Flame size={16}/><span>Challenges done</span><b>{progress.challengesDone.length}</b></div></div></div></div>
    <ChallengePanel progress={progress} onCompleteChallenge={completeChallenge}/>
    <section className="badge-panel"><div className="section-heading compact"><div><span className="eyebrow">REWARDS</span><h2>Badges for showing up</h2></div><Award size={20}/></div><div className="badge-grid">{badges.map(badge => { const Icon = badge.icon; const earned = progress.badges.includes(badge.id); return <div className={`badge-card ${earned ? 'earned' : ''}`} key={badge.id}><div><Icon size={19}/></div><strong>{badge.name}</strong><p>{badge.text}</p><span>{earned ? 'UNLOCKED' : 'IN PROGRESS'}</span></div> })}</div></section>
  </>
  const renderLesson = () => <div className="page-wrap"><button className="back-button" onClick={() => setView('home')}><ArrowLeft size={16}/> Back to missions</button><header className={`lesson-header tone-${activeSection.accent}`}><div><span className="eyebrow">MISSION {activeSection.index} / {activeSection.kicker}</span><h1>{activeSection.title}</h1><p>{activeSection.short}</p></div><div className="lesson-meta"><IconBadge icon={Clock3} label={activeSection.time} tone={activeSection.accent}/><IconBadge icon={progress.completedSections.includes(activeSection.id) ? CheckCircle2 : Lock} label={progress.completedSections.includes(activeSection.id) ? 'Passed' : 'Quiz gated'} tone={progress.completedSections.includes(activeSection.id) ? 'lime' : activeSection.accent}/></div></header><article className="lesson-content"><LessonBody id={activeSection.id}/></article><div className="quiz-cta"><div><span className="eyebrow">PROVE THE SIGNAL</span><h2>Ready for the knowledge check?</h2><p>Five questions. Immediate feedback. 80% unlock threshold.</p></div><button className="primary-button" onClick={() => goQuiz(activeSection.id)}>{progress.quizScores[activeSection.id] ? 'Retake quiz' : 'Start quiz'} <ArrowRight size={16}/></button></div>{nextSection && <div className="next-lock"><Lock size={17}/><span><strong>Next mission:</strong> {nextSection.title} unlocks when you pass this quiz.</span></div>}</div>
  const renderApp = () => view === 'home' ? renderHome() : view === 'lesson' ? renderLesson() : <QuizView section={activeSection} onBack={() => setView('lesson')} onPass={onPass} onAttempt={onAttempt} previousScore={progress.quizScores[activeSection.id]}/>
  return <div className="app-shell"><CursorBots/><header className="topbar"><button className="brand" onClick={() => setView('home')}><span className="brand-mark"><Brain size={19}/></span><span>NEURAL<span>/</span>PATH</span></button><nav className={mobileMenu ? 'open' : ''}>{sectionMeta.map(section => <button className={activeSectionId === section.id && view !== 'home' ? 'active' : ''} key={section.id} onClick={() => goLesson(section.id)} disabled={locked(section.id)}><span>{section.index}</span>{section.title.replace('What is ', '').replace('AI Model ', '')}</button>)}<button onClick={() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })}><GitBranch size={14}/> Roadmap</button></nav><div className="topbar-actions"><div className="search-box"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Find a mission…" aria-label="Search missions"/>{searchResults.length > 0 && <div className="search-results">{searchResults.map(result => <button key={result.id} onClick={() => { goLesson(result.id); setSearch('') }}><result.icon size={14}/><span>{result.title}</span><ArrowRight size={13}/></button>)}</div>}</div><div className="top-stat"><Flame size={15}/><span>{progress.streak}</span></div><div className="top-stat points"><Trophy size={15}/><span>{progress.totalPoints}</span></div><button className="theme-button" onClick={() => setDarkMode(v => !v)} aria-label="Toggle dark mode">{darkMode ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="menu-button" onClick={() => setMobileMenu(v => !v)} aria-label="Toggle navigation">{mobileMenu ? <X size={18}/> : <Menu size={18}/>}</button></div></header><main>{renderApp()}</main><footer><div><span className="brand-text">NEURAL/PATH</span><p>Learn the systems. Question the hype. Build responsibly.</p></div><div className="footer-note"><span>LOCAL-FIRST PROGRESS</span><span>DESIGNED FOR CURIOUS HUMANS</span></div></footer>{toast && <div className="toast"><Sparkles size={16}/><span>{toast}</span><button onClick={() => setToast(null)}><X size={14}/></button></div>}</div>
}

export default App
