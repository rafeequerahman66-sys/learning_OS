import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LayoutDashboard, GitBranch, Sun, BookOpen, FolderGit2, Sparkles, TrendingUp,
  Check, Circle, CircleDot, Plus, X, ExternalLink, Github, Send, Loader2,
  Flame, Clock, Target, Trash2, Search, Pencil, Brain, Coins, ChevronRight,
  Calendar, Award, BookMarked, Trophy, ArrowUpRight, GraduationCap
} from 'lucide-react';

// =============== DATA MODEL ===============

const PATHS = {
  ai: {
    label: 'AI',
    accent: '#c8ff3d',
    accentSoft: 'rgba(200, 255, 61, 0.12)',
    icon: Brain,
    intro: "For builders, not researchers. The fastest credible path from zero to shipping production AI products. Each phase ends with something that runs.",
    featuredCourses: [
      {
        title: 'Applied LLMs Mastery 2024',
        author: 'Aishwarya Naresh Reganti',
        duration: '10 weeks · self-paced · free',
        url: 'https://areganti.notion.site/Applied-LLMs-Mastery-2024-562ddaa27791463e9a1286199325045c',
        description: "A comprehensive week-by-week curriculum covering LLM foundations, prompting, fine-tuning, RAG, tooling, evaluation, deployment, challenges, and emerging research. Pairs cleanly with the LLM Engineering and Production AI phases — do it alongside them, not before.",
        covers: ['LLMs', 'Prompt Eng', 'Fine-Tuning', 'RAG', 'Tools', 'Evals', 'Deployment'],
      },
    ],
    categories: [
      { id: 'ai-foundation', label: 'Foundations',
        intro: "Tools you'll use every day for the next decade. Don't skip them; don't over-invest in them either.",
        topics: [
          { id: 'python', name: 'Python' },
          { id: 'git', name: 'Git & GitHub' },
          { id: 'apis', name: 'APIs & HTTP' },
          { id: 'dsa', name: 'Data Structures' },
        ]},
      { id: 'ai-data', label: 'Data Skills',
        intro: "Eighty percent of ML work is data work. Earn fluency here before reaching for fancy models.",
        topics: [
          { id: 'numpy', name: 'NumPy' },
          { id: 'pandas', name: 'Pandas' },
          { id: 'data-cleaning', name: 'Data Cleaning & EDA' },
        ]},
      { id: 'ai-math', label: 'Math Intuition',
        intro: "Not proofs. Intuition. Just enough to read a paper and debug a model — and no more, until you need more.",
        topics: [
          { id: 'math-ml', name: 'Math for ML' },
        ]},
      { id: 'ai-ml', label: 'Classical ML',
        intro: "Most production ML still lives here. Master it before deep learning seduces you with results.",
        topics: [
          { id: 'sklearn', name: 'Scikit-Learn' },
          { id: 'model-eval', name: 'Model Evaluation' },
        ]},
      { id: 'ai-dl', label: 'Deep Learning',
        intro: "Enough to know what's under the hood — not enough to invent new architectures. Pick one framework and stick with it.",
        topics: [
          { id: 'nn', name: 'Neural Networks' },
          { id: 'pytorch', name: 'PyTorch' },
          { id: 'tensorflow', name: 'TensorFlow' },
          { id: 'transformers', name: 'Transformers' },
        ]},
      { id: 'ai-llm', label: 'LLM Engineering',
        intro: "The core. Where you actually build product. Move slowly here and master every piece — this is your home.",
        topics: [
          { id: 'llms', name: 'LLMs' },
          { id: 'prompt', name: 'Prompt Engineering' },
          { id: 'embeddings', name: 'Embeddings & Vector DBs' },
          { id: 'rag', name: 'RAG' },
          { id: 'agents', name: 'AI Agents' },
          { id: 'evals', name: 'Evals & Observability' },
        ]},
      { id: 'ai-prod', label: 'Production AI',
        intro: "Anyone can prototype. Few ship. The gap is everything in this phase.",
        topics: [
          { id: 'finetune', name: 'Fine-Tuning' },
          { id: 'multiagent', name: 'Multi-Agent Systems' },
          { id: 'deploy-ai', name: 'Deploying AI Apps' },
          { id: 'aiproducts', name: 'AI Products' },
        ]},
    ],
  },
  web3: {
    label: 'Web3',
    accent: '#ff9233',
    accentSoft: 'rgba(255, 146, 51, 0.12)',
    icon: Coins,
    intro: "Mental models first, then Solidity, then dApps. Security is a habit, not a phase. Audit yourself before the market does.",
    categories: [
      { id: 'w3-foundation', label: 'Mental Models',
        intro: "Most beginners skip this and pay for it forever. Build the right map before you walk into the territory.",
        topics: [
          { id: 'blockchain', name: 'Blockchain Basics' },
          { id: 'crypto', name: 'Cryptography' },
          { id: 'wallets', name: 'Wallets & Keys' },
          { id: 'ethereum', name: 'Ethereum & the EVM' },
        ]},
      { id: 'w3-solidity', label: 'Solidity',
        intro: "The language. Quirky, opinionated, unforgiving. Reps over speed. Write more than you read.",
        topics: [
          { id: 'solidity', name: 'Solidity' },
          { id: 'foundry', name: 'Foundry & Tooling' },
          { id: 'testing', name: 'Testing & Fuzzing' },
        ]},
      { id: 'w3-standards', label: 'Standards & Patterns',
        intro: "You won't invent these. You'll use them every time. Memorize the shape, then never write them from scratch again.",
        topics: [
          { id: 'erc-standards', name: 'ERC Standards' },
          { id: 'openzeppelin', name: 'OpenZeppelin Patterns' },
        ]},
      { id: 'w3-security', label: 'Security',
        intro: "The most important Web3 skill. Money on the line. No undo button. Read a hack post-mortem every Monday.",
        topics: [
          { id: 'security', name: 'Smart Contract Security' },
          { id: 'gas-opt', name: 'Gas Optimization' },
        ]},
      { id: 'w3-dev', label: 'Full-Stack Web3',
        intro: "Connecting your chain to the world. Where dApps come alive — and where most Web3 UX still falls apart.",
        topics: [
          { id: 'sc-integration', name: 'Smart Contract Integration' },
          { id: 'web3-frontend', name: 'Web3 Frontend' },
          { id: 'oracles-indexing', name: 'Oracles & Indexing' },
        ]},
      { id: 'w3-defi', label: 'DeFi',
        intro: "Finance, reimagined as code. Where most Web3 capital and innovation lives — and where most exploits happen.",
        topics: [
          { id: 'defi', name: 'DeFi Primitives' },
          { id: 'account-abstraction', name: 'Account Abstraction' },
        ]},
      { id: 'w3-advanced', label: 'Protocol & Beyond',
        intro: "The frontier. Only enter once dApps feel comfortable. Most builders never need this — but you should know it exists.",
        topics: [
          { id: 'daos', name: 'DAOs & Governance' },
          { id: 'l2s', name: 'L2s & Rollups' },
          { id: 'protocol', name: 'Protocol Development' },
        ]},
    ],
  },
};

// Suggested mini-projects per topic
const PROJECT_SUGGESTIONS = {
  // AI: Foundations
  python: 'Expense Tracker', git: 'Personal Site Repo', apis: 'Weather App',
  dsa: 'Algorithm Visualizer',
  // AI: Data
  numpy: 'Stock Returns Analyzer', pandas: 'Sales Dashboard',
  'data-cleaning': 'Messy CSV → Clean Dataset',
  // AI: Math
  'math-ml': 'Gradient Descent from Scratch',
  // AI: ML
  sklearn: 'House Price Predictor',
  'model-eval': 'Eval Pipeline + Metrics Dashboard',
  // AI: DL
  nn: 'Digit Classifier (NumPy only)', pytorch: 'Image Classifier',
  tensorflow: 'Mobile-Ready Model',
  transformers: 'Build nanoGPT from scratch',
  // AI: LLM
  llms: 'Custom Assistant', prompt: 'Prompt Library',
  embeddings: 'Semantic Search over Your Files',
  rag: 'PDF Chat App', agents: 'AI Research Agent',
  evals: 'LLM Eval Suite for your app',
  // AI: Prod
  finetune: 'Domain Expert Model',
  multiagent: 'Crew of Agents',
  'deploy-ai': 'RAG App Live on Modal',
  aiproducts: 'SaaS MVP',
  // Web3: Foundation
  blockchain: 'Block Explorer', crypto: 'Encryption Tool',
  wallets: 'Wallet Connect Demo',
  ethereum: 'Transaction Lifecycle Tracer',
  // Web3: Solidity
  solidity: 'ERC-20 Token (no OZ)',
  foundry: 'Foundry Project Template (deploy + verify)',
  testing: '100% Coverage Test Suite',
  // Web3: Standards
  'erc-standards': 'ERC-20 + ERC-721 from Scratch',
  openzeppelin: 'Upgradeable, Role-Based, Pausable Token',
  // Web3: Security
  security: 'Damn Vulnerable DeFi Solutions',
  'gas-opt': '50% Gas Reduction Refactor',
  // Web3: Dev
  'sc-integration': 'DApp Frontend',
  'web3-frontend': 'Web3 Portfolio Site',
  'oracles-indexing': 'Price Tracker dApp (Chainlink + The Graph)',
  // Web3: DeFi
  defi: 'Staking App',
  'account-abstraction': 'Smart Wallet with Social Recovery',
  // Web3: Advanced
  daos: 'DAO Voting App',
  l2s: 'Multi-L2 Deploy Script (OP + Arb + Base)',
  protocol: 'Custom L2 Demo',
};

// Structured multi-week courses (bootcamps). Tracked separately from per-topic progress.
const COURSES = {
  'applied-llms-mastery-2024': {
    id: 'applied-llms-mastery-2024',
    title: 'Applied LLMs Mastery 2024',
    author: 'Aishwarya Naresh Reganti',
    pathId: 'ai',
    duration: '10 weeks · self-paced · free',
    url: 'https://areganti.notion.site/Applied-LLMs-Mastery-2024-562ddaa27791463e9a1286199325045c',
    githubUrl: 'https://github.com/aishwaryanr/awesome-generative-ai-guide/tree/main/free_courses/Applied_LLMs_Mastery_2024',
    description: "A comprehensive week-by-week curriculum covering LLM foundations, prompting, fine-tuning, RAG, tooling, evaluation, deployment, challenges, and emerging research. Pair it with Phase 6 (LLM Engineering) and Phase 7 (Production AI) — do one week alongside one topic.",
    weeks: [
      { num: 1, title: 'Practical Introduction to LLMs',
        topics: ['Applied LLM Foundations', 'Real-World LLM Use Cases', 'Domain and Task Adaptation Methods'],
        mapsTo: ['llms'] },
      { num: 2, title: 'Prompting and Prompt Engineering',
        topics: ['Basic Prompting Principles', 'Types of Prompting', 'Applications, Risks and Advanced Prompting'],
        mapsTo: ['prompt'] },
      { num: 3, title: 'LLM Fine-Tuning',
        topics: ['Basics of Fine-Tuning', 'Types of Fine-Tuning (LoRA, QLoRA)', 'Fine-Tuning Challenges'],
        mapsTo: ['finetune'] },
      { num: 4, title: 'Retrieval-Augmented Generation (RAG)',
        topics: ['Understanding the RAG Concept', 'Key Components of RAG', 'Advanced RAG Methods'],
        mapsTo: ['rag', 'embeddings'] },
      { num: 5, title: 'Tools for Building LLM Apps',
        topics: ['Fine-Tuning Tools', 'RAG Tools', 'Observability, Serving, Vector Search'],
        mapsTo: ['rag', 'agents'] },
      { num: 6, title: 'LLM Evaluation Techniques',
        topics: ['Types of LLM Evaluation', 'Behavior vs. Capability Evals', 'Benchmarks and Tooling'],
        mapsTo: ['evals'] },
      { num: 7, title: 'Building Your Own LLM Application',
        topics: ['Architecture Choices', 'End-to-End Pipeline', 'Iteration and Improvement'],
        mapsTo: ['aiproducts'] },
      { num: 8, title: 'Advanced Features and Deployment',
        topics: ['LLMOps Fundamentals', 'Serving and Scaling', 'Cost and Latency Engineering'],
        mapsTo: ['deploy-ai'] },
      { num: 9, title: 'Challenges with LLMs',
        topics: ['Hallucinations and Safety', 'Bias and Alignment', 'Limitations and Mitigations'],
        mapsTo: ['evals', 'aiproducts'] },
      { num: 10, title: 'Emerging Research Trends',
        topics: ['Recent Papers and Breakthroughs', 'Multimodal LLMs', 'Future Directions'],
        mapsTo: ['multiagent'] },
      { num: 11, title: 'Bonus · LLM Architectural Basics',
        topics: ['Transformer Fundamentals', 'Attention Mechanisms', 'Architecture Variants'],
        mapsTo: ['transformers', 'nn'] },
    ],
  },
};

// Curated default notes + best-in-class resources for each topic.
// These pre-populate on first load. User edits always win.
const TOPIC_DEFAULTS = {
  // ============ AI: FOUNDATION ============
  python: {
    notes: "The lingua franca of AI. Focus on data types, control flow, functions, list/dict comprehensions. Build small scripts daily — 2 weeks max before moving to NumPy/Pandas. CS50P is the best free start.",
    resources: {
      video: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
      course: 'https://cs50.harvard.edu/python/',
      docs: 'https://docs.python.org/3/tutorial/',
      article: 'https://realpython.com/python-basics/',
      github: 'https://github.com/TheAlgorithms/Python',
    },
  },
  git: {
    notes: "Master 6 commands first: clone, add, commit, push, pull, branch. Set up SSH keys early. Every project from now on lives on GitHub — public if possible. 1-2 days, not a week.",
    resources: {
      video: 'https://www.youtube.com/watch?v=RGOj5yH7evk',
      course: 'https://www.theodinproject.com/lessons/foundations-introduction-to-git',
      docs: 'https://git-scm.com/book/en/v2',
      article: 'https://www.atlassian.com/git/tutorials',
      github: 'https://github.com/github/git-guides',
    },
  },
  apis: {
    notes: "How software talks to other software. Learn REST + JSON: GET, POST, headers, auth tokens, status codes. Practice with public APIs (OpenWeather, GitHub). Building a weather app is the rite of passage.",
    resources: {
      video: 'https://www.youtube.com/watch?v=GZvSYJDk-us',
      course: 'https://academy.postman.com/path/api-fundamentals',
      docs: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API',
      article: 'https://restfulapi.net/',
      github: 'https://github.com/public-apis/public-apis',
    },
  },
  dsa: {
    notes: "Know which structure fits which problem, not how to invert binary trees from scratch. Focus on Big-O intuition over LeetCode grinding. NeetCode's roadmap is the focused path.",
    resources: {
      video: 'https://www.youtube.com/watch?v=RBSGKlAvoiM',
      course: 'https://cs50.harvard.edu/x/',
      docs: 'https://neetcode.io/roadmap',
      article: 'https://www.geeksforgeeks.org/data-structures/',
      github: 'https://github.com/trekhleb/javascript-algorithms',
    },
  },

  // ============ AI: ML ============
  numpy: {
    notes: "The math backbone of every ML library. Master arrays vs lists, vectorization (no loops!), broadcasting, slicing. If you understand why `arr * 2` is fast and the loop version is slow, you've got it.",
    resources: {
      video: 'https://www.youtube.com/watch?v=GB9ByFAIAH4',
      course: 'https://www.kaggle.com/learn/intro-to-machine-learning',
      docs: 'https://numpy.org/learn/',
      article: 'https://numpy.org/doc/stable/user/quickstart.html',
      github: 'https://github.com/rougier/numpy-100',
    },
  },
  pandas: {
    notes: "Spreadsheets in code. The 80%: read_csv, DataFrames, .loc/.iloc, groupby, merge, value_counts. Don't memorize — bookmark the docs and practice on Kaggle datasets.",
    resources: {
      video: 'https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS',
      course: 'https://www.kaggle.com/learn/pandas',
      docs: 'https://pandas.pydata.org/docs/user_guide/10min.html',
      article: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html',
      github: 'https://github.com/justmarkham/pandas-videos',
    },
  },
  sklearn: {
    notes: "Classical ML in 4 lines. Pattern to internalize: fit, predict, score. Try linear/logistic regression, decision trees, random forests before deep learning. Most production ML still uses sklearn.",
    resources: {
      video: 'https://www.youtube.com/watch?v=0B5eIE_1vpU',
      course: 'https://www.kaggle.com/learn/intermediate-machine-learning',
      docs: 'https://scikit-learn.org/stable/user_guide.html',
      article: 'https://scikit-learn.org/stable/tutorial/index.html',
      github: 'https://github.com/jakevdp/PythonDataScienceHandbook',
    },
  },

  // ============ AI: DEEP LEARNING ============
  nn: {
    notes: "Watch 3Blue1Brown's series first (4 videos), then build a NN from scratch in NumPy following Karpathy's micrograd. Understanding backprop by hand once is worth 10 frameworks.",
    resources: {
      video: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi',
      course: 'https://www.coursera.org/specializations/deep-learning',
      docs: 'https://www.deeplearningbook.org/',
      article: 'https://karpathy.github.io/2019/04/25/recipe/',
      github: 'https://github.com/karpathy/nn-zero-to-hero',
    },
  },
  tensorflow: {
    notes: "Google's framework. Easier API (Keras) for beginners. If you're building production AI products or mobile/embedded → TF. If you're doing research or LLMs → PyTorch. For learning, either works.",
    resources: {
      video: 'https://www.youtube.com/watch?v=tPYj3fFJGjk',
      course: 'https://www.tensorflow.org/resources/learn-ml',
      docs: 'https://www.tensorflow.org/tutorials',
      article: 'https://www.tensorflow.org/guide',
      github: 'https://github.com/tensorflow/examples',
    },
  },
  pytorch: {
    notes: "The framework modern AI research uses. More flexible than TF, slightly steeper curve. Daniel Bourke's free course is unbeatable. Learn: tensors, autograd, nn.Module, DataLoader. Build an image classifier first.",
    resources: {
      video: 'https://www.youtube.com/watch?v=Z_ikDlimN6A',
      course: 'https://www.learnpytorch.io/',
      docs: 'https://pytorch.org/tutorials/',
      article: 'https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html',
      github: 'https://github.com/pytorch/examples',
    },
  },

  // ============ AI: MODERN ============
  llms: {
    notes: "The defining tech of this decade. Start with Karpathy's 'Intro to LLMs' (1 hour) — best free overview that exists. Then build nanoGPT to see the inside. Understand: tokens, attention, context window, temperature.",
    resources: {
      video: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
      course: 'https://huggingface.co/learn/nlp-course',
      docs: 'https://huggingface.co/learn',
      article: 'https://karpathy.github.io/2023/05/24/state-of-gpt/',
      github: 'https://github.com/karpathy/nanoGPT',
    },
  },
  prompt: {
    notes: "More craft than science. Skills: clear instructions, few-shot examples, chain-of-thought, structured output (JSON). Anthropic's docs are the gold standard. Build your own prompt library as you go.",
    resources: {
      video: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
      course: 'https://learnprompting.org/',
      docs: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview',
      article: 'https://cookbook.openai.com/',
      github: 'https://github.com/dair-ai/Prompt-Engineering-Guide',
    },
  },
  rag: {
    notes: "Give your LLM external knowledge. Pipeline: chunk → embed → store in vector DB → retrieve → stuff into prompt. Build a PDF chat app — teaches everything. Simple RAG beats complex RAG for most use cases.",
    resources: {
      video: 'https://www.youtube.com/watch?v=sVcwVQRHIc8',
      course: 'https://www.deeplearning.ai/short-courses/building-applications-vector-databases/',
      docs: 'https://docs.llamaindex.ai/',
      article: 'https://www.anthropic.com/news/contextual-retrieval',
      github: 'https://github.com/langchain-ai/rag-from-scratch',
    },
  },
  agents: {
    notes: "LLMs + tools + loops. Pattern: LLM decides → calls tool → gets result → decides next action. Anthropic's 'Building Effective Agents' is the single best resource. Build one that does something useful daily.",
    resources: {
      video: 'https://www.youtube.com/watch?v=DWUdGhRrv2c',
      course: 'https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/',
      docs: 'https://langchain-ai.github.io/langgraph/',
      article: 'https://www.anthropic.com/research/building-effective-agents',
      github: 'https://github.com/langchain-ai/langgraph',
    },
  },

  // ============ AI: ADVANCED ============
  finetune: {
    notes: "Customizing a pre-trained model. 95% of the time you don't need this — prompts + RAG are enough. When you do: use LoRA/QLoRA (parameter-efficient). Master LLM basics first.",
    resources: {
      video: 'https://www.youtube.com/watch?v=eC6Hd1hFvos',
      course: 'https://www.deeplearning.ai/short-courses/finetuning-large-language-models/',
      docs: 'https://huggingface.co/docs/peft/index',
      article: 'https://huggingface.co/blog/4bit-transformers-bitsandbytes',
      github: 'https://github.com/huggingface/peft',
    },
  },
  multiagent: {
    notes: "Multiple LLMs talking to each other to solve harder problems. Frameworks: CrewAI, AutoGen, LangGraph. Risk: complexity explodes fast, debugging is painful. Start with 2 agents (planner + executor).",
    resources: {
      video: 'https://www.youtube.com/watch?v=tBJXdsoQDfk',
      course: 'https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/',
      docs: 'https://docs.crewai.com/',
      article: 'https://microsoft.github.io/autogen/',
      github: 'https://github.com/microsoft/autogen',
    },
  },
  aiproducts: {
    notes: "Where you go from learner to builder. Chip Huyen's 'AI Engineering' book is the textbook. Skills: evals, cost/latency tradeoffs, hallucination handling, observability. Shipping > studying.",
    resources: {
      video: 'https://www.youtube.com/watch?v=lzrk4uABCRY',
      course: 'https://fullstackdeeplearning.com/llm-bootcamp/',
      docs: 'https://huyenchip.com/2023/04/11/llm-engineering.html',
      article: 'https://huyenchip.com/2024/07/25/genai-platform.html',
      github: 'https://github.com/chiphuyen/aie-book',
    },
  },

  // ============ WEB3: FOUNDATION ============
  blockchain: {
    notes: "Distributed ledger, consensus, immutability — three words to understand deeply. Don't waste time on coins/prices. Focus on: what problem does blockchain actually solve? When is it the right tool?",
    resources: {
      video: 'https://www.youtube.com/watch?v=bBC-nXj3Ng4',
      course: 'https://updraft.cyfrin.io/courses/blockchain-basics',
      docs: 'https://ethereum.org/en/learn/',
      article: 'https://andersbrownworth.com/blockchain/',
      github: 'https://github.com/ethereumbook/ethereumbook',
    },
  },
  wallets: {
    notes: "Private keys, public keys, addresses, seed phrases — the user's identity on-chain. Set up MetaMask on a testnet today. The wallet IS the user — there's no 'forgot password'. Shapes all Web3 UX.",
    resources: {
      video: 'https://www.youtube.com/watch?v=tBC5KvFG_3w',
      course: 'https://metamask.io/learn/',
      docs: 'https://docs.metamask.io/',
      article: 'https://ethereum.org/en/wallets/',
      github: 'https://github.com/rainbow-me/rainbow',
    },
  },
  crypto: {
    notes: "You need intuition, not a PhD. Focus on: hash functions (one-way), public-key crypto (asymmetric), digital signatures, Merkle trees. You'll use these primitives but rarely implement them.",
    resources: {
      video: 'https://www.youtube.com/watch?v=jhXCTbFnK8o',
      course: 'https://www.coursera.org/learn/crypto',
      docs: 'https://cryptobook.us/',
      article: 'https://cryptohack.org/',
      github: 'https://github.com/nakov/practical-cryptography-for-developers-book',
    },
  },

  // ============ WEB3: SMART CONTRACTS ============
  solidity: {
    notes: "The language of Ethereum smart contracts. Quirky but learnable. Master state variables, functions, modifiers, events, mappings. Patrick Collins' free Foundry course (50+ hrs) is THE resource. Always write tests.",
    resources: {
      video: 'https://www.youtube.com/watch?v=umepbfKp5rI',
      course: 'https://updraft.cyfrin.io/courses/solidity',
      docs: 'https://docs.soliditylang.org/',
      article: 'https://solidity-by-example.org/',
      github: 'https://github.com/OpenZeppelin/openzeppelin-contracts',
    },
  },
  ethereum: {
    notes: "The 'world computer'. EVM, gas, transactions, blocks, accounts (EOA vs contract). Understand the lifecycle of a transaction end-to-end. This knowledge transfers to every EVM chain.",
    resources: {
      video: 'https://www.youtube.com/watch?v=jxLkbJozKbY',
      course: 'https://updraft.cyfrin.io/',
      docs: 'https://ethereum.org/en/developers/',
      article: 'https://ethereum.org/en/whitepaper/',
      github: 'https://github.com/ethereumbook/ethereumbook',
    },
  },

  // ============ WEB3: DEVELOPMENT ============
  'sc-integration': {
    notes: "Connecting frontend to chain. viem (modern) > ethers.js (older). For React: wagmi + RainbowKit is the stack. Learn: connect wallet, read state, call functions, listen to events.",
    resources: {
      video: 'https://www.youtube.com/watch?v=yk7nVp5HTCk',
      course: 'https://updraft.cyfrin.io/courses/full-stack-web3-development-crash-course',
      docs: 'https://wagmi.sh/',
      article: 'https://viem.sh/docs/getting-started',
      github: 'https://github.com/wevm/viem',
    },
  },
  'web3-frontend': {
    notes: "React skills + wallet UX. Every state change is a transaction — slow, can fail, costs money. Design for pending states, errors, gas estimation. RainbowKit handles 80% of wallet UX out of the box.",
    resources: {
      video: 'https://www.youtube.com/watch?v=a0osIaAOFSE',
      course: 'https://buildspace.so/',
      docs: 'https://www.rainbowkit.com/',
      article: 'https://wagmi.sh/react/getting-started',
      github: 'https://github.com/wevm/wagmi',
    },
  },

  // ============ WEB3: ADVANCED ============
  defi: {
    notes: "Finance rebuilt as code. Start with Uniswap (AMMs) and Aave (lending). Understand: AMM curves, impermanent loss, liquidation, yield farming. Build a staking app as your reps project.",
    resources: {
      video: 'https://www.youtube.com/@Finematics',
      course: 'https://updraft.cyfrin.io/courses/advanced-foundry',
      docs: 'https://docs.uniswap.org/',
      article: 'https://defillama.com/',
      github: 'https://github.com/Uniswap/v3-core',
    },
  },
  daos: {
    notes: "Decentralized governance — code-based organizations. Aragon, Snapshot, Tally are the main tools. Most DAOs are token-voting; better models exist (quadratic, conviction). Vitalik's 'DAOs are not corporations' reshapes the frame.",
    resources: {
      video: 'https://www.youtube.com/watch?v=KHm0uUPqmVE',
      course: 'https://daomasters.xyz/',
      docs: 'https://docs.aragon.org/',
      article: 'https://vitalik.eth.limo/general/2022/09/20/daos.html',
      github: 'https://github.com/aragon/osx',
    },
  },
  protocol: {
    notes: "The deep end — building rails others build on. Topics: L2 scaling (optimistic vs zk rollups), consensus design, EVM internals, MEV. Cyfrin's advanced course + Optimism specs are good entry points.",
    resources: {
      video: 'https://www.youtube.com/watch?v=7pWxCklcNsU',
      course: 'https://updraft.cyfrin.io/courses/advanced-foundry',
      docs: 'https://specs.optimism.io/',
      article: 'https://vitalik.eth.limo/',
      github: 'https://github.com/ethereum-optimism/optimism',
    },
  },

  // ============ AI: NEW (DATA / MATH / ML / DL / LLM / PROD) ============
  'data-cleaning': {
    notes: "The unglamorous reality of ML. Missing values, weird types, outliers, label leakage. Master pandas patterns: dropna, fillna, melt, pivot, merge. EDA = look hard at your data before modeling it. Matplotlib + seaborn for the visuals.",
    resources: {
      video: 'https://www.youtube.com/watch?v=bDhvCp3_lYw',
      course: 'https://www.kaggle.com/learn/data-cleaning',
      docs: 'https://pandas.pydata.org/docs/user_guide/missing_data.html',
      article: 'https://www.kaggle.com/code/pmarcelino/comprehensive-data-exploration-with-python',
      github: 'https://github.com/jvns/pandas-cookbook',
    },
  },
  'math-ml': {
    notes: "Not proofs — intuition. Vectors as arrows, matrices as transformations, derivatives as rates of change. 3Blue1Brown's Essence series (Linear Algebra + Calculus) is the canon. Add basic probability, and you have what you need to debug models.",
    resources: {
      video: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
      course: 'https://mml-book.github.io/',
      docs: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr',
      article: 'https://www.khanacademy.org/math/statistics-probability',
      github: 'https://github.com/fastai/numerical-linear-algebra',
    },
  },
  'model-eval': {
    notes: "Metrics depend on the problem. Accuracy lies on imbalanced data — use F1, precision/recall, ROC-AUC. Always split train/val/test. Cross-validate when data is scarce. Watch for label leakage; it's the silent killer of real-world models.",
    resources: {
      video: 'https://www.youtube.com/watch?v=85dtiMz9tSo',
      course: 'https://developers.google.com/machine-learning/crash-course/classification/video-lecture',
      docs: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
      article: 'https://www.jeremyjordan.me/evaluating-a-machine-learning-model/',
      github: 'https://github.com/donnemartin/data-science-ipython-notebooks',
    },
  },
  transformers: {
    notes: "The architecture that broke modern AI open. You don't need to invent it — you need to FEEL attention, KV cache, positional encoding. Karpathy's 'Let's build GPT' (2hr video) is the single best resource ever made on this topic. Watch it twice.",
    resources: {
      video: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
      course: 'https://huggingface.co/learn/nlp-course/chapter1/1',
      docs: 'https://jalammar.github.io/illustrated-transformer/',
      article: 'https://arxiv.org/abs/1706.03762',
      github: 'https://github.com/karpathy/nanoGPT',
    },
  },
  embeddings: {
    notes: "An embedding is a vector that captures meaning — similar meanings sit near each other in space. Foundation of RAG, search, recommendations. Pinecone/Chroma/Qdrant for storage. OpenAI/Cohere/Voyage for models. Don't overthink the vendor choice.",
    resources: {
      video: 'https://www.youtube.com/watch?v=ySus5ZS0b94',
      course: 'https://www.pinecone.io/learn/',
      docs: 'https://platform.openai.com/docs/guides/embeddings',
      article: 'https://simonwillison.net/2023/Oct/23/embeddings/',
      github: 'https://github.com/chroma-core/chroma',
    },
  },
  evals: {
    notes: "Vibes-based testing is why most AI apps die in production. Build evals BEFORE you have a problem. Test for: correctness, hallucinations, latency, cost. LangSmith/LangFuse/Braintrust for observability. Hamel Husain's writing is the reference.",
    resources: {
      video: 'https://www.youtube.com/watch?v=eLXF0VojuSs',
      course: 'https://www.deeplearning.ai/short-courses/quality-safety-llm-applications/',
      docs: 'https://docs.smith.langchain.com/',
      article: 'https://hamel.dev/blog/posts/evals/',
      github: 'https://github.com/openai/evals',
    },
  },
  'deploy-ai': {
    notes: "Production needs more than the model: streaming, retries, caching, secrets, observability. Modal/Replicate for serverless GPU. Vercel for the frontend. SSE for streaming. Cache aggressively — it saves you real money fast.",
    resources: {
      video: 'https://www.youtube.com/watch?v=UlNoTyTeIhE',
      course: 'https://fullstackdeeplearning.com/llm-bootcamp/',
      docs: 'https://modal.com/docs',
      article: 'https://sdk.vercel.ai/docs',
      github: 'https://github.com/vercel/ai',
    },
  },

  // ============ WEB3: NEW (SOLIDITY / STANDARDS / SECURITY / DEV / DEFI / ADV) ============
  foundry: {
    notes: "Foundry > Hardhat in 2026. Faster, written in Rust, Solidity-native tests. Master: forge build/test/script, cast for chain queries, anvil for local node. Patrick Collins' Foundry course is the gold standard.",
    resources: {
      video: 'https://www.youtube.com/watch?v=umepbfKp5rI',
      course: 'https://updraft.cyfrin.io/courses/foundry',
      docs: 'https://book.getfoundry.sh/',
      article: 'https://www.rareskills.io/post/foundry-testing-solidity',
      github: 'https://github.com/foundry-rs/foundry',
    },
  },
  testing: {
    notes: "In Web3, untested code is theft waiting to happen. Unit tests for logic, integration for flow, fuzz for edge cases, invariant for system properties. Foundry's built-in fuzzing is excellent. Aim for 100% coverage. No exceptions.",
    resources: {
      video: 'https://www.youtube.com/watch?v=juyY-CTolac',
      course: 'https://updraft.cyfrin.io/courses/advanced-foundry',
      docs: 'https://book.getfoundry.sh/forge/fuzz-testing',
      article: 'https://www.rareskills.io/post/invariant-testing-solidity',
      github: 'https://github.com/crytic/properties',
    },
  },
  'erc-standards': {
    notes: "ERC-20 (fungible) and ERC-721 (NFTs) you'll use weekly. ERC-1155 (multi-token) for games. ERC-4626 (vaults) for DeFi. Read the EIPs themselves — they're short. Implement each from scratch once before reaching for OpenZeppelin.",
    resources: {
      video: 'https://www.youtube.com/watch?v=8rpir_ZSK1g',
      course: 'https://updraft.cyfrin.io/courses/advanced-foundry',
      docs: 'https://eips.ethereum.org/erc',
      article: 'https://solidity-by-example.org/app/erc20/',
      github: 'https://github.com/OpenZeppelin/openzeppelin-contracts/tree/master/contracts/token',
    },
  },
  openzeppelin: {
    notes: "OZ is the standard library of Web3. Reuse, don't reinvent. Master patterns: Ownable, AccessControl, Pausable, ReentrancyGuard, Upgradeable proxies. Read their source — it's some of the best Solidity ever written.",
    resources: {
      video: 'https://www.youtube.com/watch?v=Tjvy3Y9JxRk',
      course: 'https://www.openzeppelin.com/learn',
      docs: 'https://docs.openzeppelin.com/contracts/',
      article: 'https://wizard.openzeppelin.com/',
      github: 'https://github.com/OpenZeppelin/openzeppelin-contracts',
    },
  },
  security: {
    notes: "The most important Web3 skill. Common bugs: reentrancy, integer overflow, access control flaws, oracle manipulation, flash loan attacks. Read Rekt.news weekly. Use Slither/Mythril. Damn Vulnerable DeFi is the best practice ground that exists.",
    resources: {
      video: 'https://www.youtube.com/watch?v=pYi2OXSeQT8',
      course: 'https://www.damnvulnerabledefi.xyz/',
      docs: 'https://swcregistry.io/',
      article: 'https://rekt.news/',
      github: 'https://github.com/crytic/slither',
    },
  },
  'gas-opt': {
    notes: "Gas costs real money. Big wins: storage packing, custom errors over require strings, immutables, calldata over memory, unchecked math where safe. RareSkills' gas guide is the bible. Profile before you optimize — premature optimization burns time.",
    resources: {
      video: 'https://www.youtube.com/watch?v=DvAUvZD5RJI',
      course: 'https://www.rareskills.io/post/gas-optimization',
      docs: 'https://docs.soliditylang.org/en/latest/internals/optimizer.html',
      article: 'https://hackmd.io/@fvictorio/gas-costs-after-berlin',
      github: 'https://github.com/iskdrews/awesome-solidity-gas-optimization',
    },
  },
  'oracles-indexing': {
    notes: "Oracles bring off-chain data on-chain (Chainlink dominates — price feeds, VRF, automation). Indexers (The Graph, Goldsky) make on-chain data queryable for frontends. Both are essential infrastructure; you'll wire them into most real dApps.",
    resources: {
      video: 'https://www.youtube.com/watch?v=Ar6_pIZGzMI',
      course: 'https://updraft.cyfrin.io/courses/advanced-foundry',
      docs: 'https://docs.chain.link/',
      article: 'https://thegraph.com/docs/en/quick-start/',
      github: 'https://github.com/smartcontractkit/chainlink',
    },
  },
  'account-abstraction': {
    notes: "ERC-4337 lets users have smart contract wallets — no seed phrases, social recovery, gas sponsorship, batch transactions. The future of Web3 UX. Safe and ZeroDev are leading. Critical for onboarding non-crypto users to your dApp.",
    resources: {
      video: 'https://www.youtube.com/watch?v=QuYZWJj65AY',
      course: 'https://www.alchemy.com/learn/account-abstraction',
      docs: 'https://www.erc4337.io/',
      article: 'https://docs.zerodev.app/',
      github: 'https://github.com/eth-infinitism/account-abstraction',
    },
  },
  l2s: {
    notes: "Where all the action is. Optimistic rollups (Optimism, Arbitrum, Base) vs ZK rollups (zkSync, Linea, Scroll). Same Solidity, cheaper gas, different finality models. Deploy everywhere — multi-chain is the default for serious dApps now.",
    resources: {
      video: 'https://www.youtube.com/watch?v=7pWxCklcNsU',
      course: 'https://l2beat.com/scaling/summary',
      docs: 'https://docs.optimism.io/',
      article: 'https://vitalik.eth.limo/general/2021/01/05/rollup.html',
      github: 'https://github.com/ethereum-optimism/optimism',
    },
  },
};

const ALL_TOPICS = [];
Object.entries(PATHS).forEach(([pathId, path]) => {
  path.categories.forEach(cat => {
    cat.topics.forEach(t => {
      ALL_TOPICS.push({ ...t, pathId, categoryId: cat.id, suggestion: PROJECT_SUGGESTIONS[t.id] });
    });
  });
});

const STORAGE_KEY = 'learning_os_state_v1';

const buildInitialState = () => {
  const topics = {};
  ALL_TOPICS.forEach(t => {
    const def = TOPIC_DEFAULTS[t.id] || {};
    const defRes = def.resources || {};
    topics[t.id] = {
      status: 'not-started', // not-started | in-progress | completed
      hours: 0,
      notes: def.notes || '',
      resources: {
        video: defRes.video || '',
        course: defRes.course || '',
        docs: defRes.docs || '',
        article: defRes.article || '',
        github: defRes.github || '',
      },
      aiNotes: null,
      completedAt: null,
    };
  });
  return {
    profile: {
      name: '',
      startDate: new Date().toISOString(),
      weeklyHourGoal: 15,
    },
    topics,
    projects: [],
    dailyLog: [],
    streak: { current: 0, longest: 0, lastActive: null },
    weeklyGoals: [],
    snippets: [],
    mentorChat: [],
    courses: Object.fromEntries(
      Object.entries(COURSES).map(([cid, c]) => [cid, {
        weeks: Object.fromEntries(
          c.weeks.map(w => [w.num, {
            status: 'not-started', topicsDone: [], notes: '', completedAt: null
          }])
        ),
      }])
    ),
  };
};

// =============== STORAGE ===============

const useStorage = () => {
  const [state, setState] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const saveTimer = useRef(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      let loadedState = null;
      try {
        if (window.storage) {
          const result = await window.storage.get(STORAGE_KEY);
          if (result?.value) {
            try { loadedState = JSON.parse(result.value); } catch (e) {}
          }
        }
      } catch (e) { /* key doesn't exist */ }
      if (!mounted) return;
      const initial = buildInitialState();
      // Smart merge per-topic: keep user edits, fill empty fields with curated defaults
      const mergeTopics = (initialTopics, loadedTopics) => {
        const out = {};
        Object.keys(initialTopics).forEach(id => {
          const init = initialTopics[id];
          const load = loadedTopics[id] || {};
          const loadRes = load.resources || {};
          out[id] = {
            ...init,
            ...load,
            notes: (load.notes && load.notes.trim()) ? load.notes : init.notes,
            resources: {
              video: loadRes.video || init.resources.video,
              course: loadRes.course || init.resources.course,
              docs: loadRes.docs || init.resources.docs,
              article: loadRes.article || init.resources.article,
              github: loadRes.github || init.resources.github,
            },
          };
        });
        return out;
      };
      const mergeCourses = (initialCourses, loadedCourses) => {
        const out = {};
        Object.keys(initialCourses).forEach(cid => {
          const initial = initialCourses[cid];
          const loaded = loadedCourses[cid] || {};
          const weeks = {};
          Object.keys(initial.weeks).forEach(weekNum => {
            const initWeek = initial.weeks[weekNum];
            const loadWeek = (loaded.weeks || {})[weekNum] || {};
            weeks[weekNum] = {
              status: loadWeek.status || initWeek.status,
              topicsDone: Array.isArray(loadWeek.topicsDone) ? loadWeek.topicsDone : initWeek.topicsDone,
              notes: loadWeek.notes !== undefined ? loadWeek.notes : initWeek.notes,
              completedAt: loadWeek.completedAt || initWeek.completedAt,
            };
          });
          out[cid] = { weeks };
        });
        return out;
      };
      const merged = loadedState ? {
        ...initial,
        ...loadedState,
        profile: { ...initial.profile, ...(loadedState.profile || {}) },
        topics: mergeTopics(initial.topics, loadedState.topics || {}),
        courses: mergeCourses(initial.courses, loadedState.courses || {}),
      } : initial;
      setState(merged);
      setLoaded(true);
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!loaded || !state) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try {
        if (window.storage) {
          await window.storage.set(STORAGE_KEY, JSON.stringify(state));
        }
      } catch (e) { console.warn('Storage save failed', e); }
    }, 250);
    return () => saveTimer.current && clearTimeout(saveTimer.current);
  }, [state, loaded]);

  return [state, setState, loaded];
};

// =============== UTILITIES ===============

const today = () => new Date().toISOString().slice(0, 10);
const formatHours = (h) => h >= 10 ? Math.round(h) : Math.round(h * 10) / 10;

const computeStats = (state) => {
  if (!state) return null;
  const allIds = ALL_TOPICS.map(t => t.id);
  const completed = allIds.filter(id => state.topics[id]?.status === 'completed').length;
  const inProgress = allIds.filter(id => state.topics[id]?.status === 'in-progress').length;
  const totalHours = allIds.reduce((s, id) => s + (state.topics[id]?.hours || 0), 0);
  const projects = state.projects.length;
  const activeProjects = state.projects.filter(p => p.status !== 'shipped').length;
  const pct = Math.round((completed / allIds.length) * 100);
  const aiTopics = ALL_TOPICS.filter(t => t.pathId === 'ai');
  const w3Topics = ALL_TOPICS.filter(t => t.pathId === 'web3');
  const aiPct = Math.round((aiTopics.filter(t => state.topics[t.id]?.status === 'completed').length / aiTopics.length) * 100);
  const w3Pct = Math.round((w3Topics.filter(t => state.topics[t.id]?.status === 'completed').length / w3Topics.length) * 100);
  let level = 'Beginner';
  if (pct >= 75) level = 'Pro';
  else if (pct >= 50) level = 'Advanced';
  else if (pct >= 25) level = 'Intermediate';
  else if (pct >= 5) level = 'Novice';
  return { completed, inProgress, totalHours, projects, activeProjects, pct, aiPct, w3Pct, level, total: allIds.length };
};

const updateStreak = (state) => {
  const t = today();
  if (state.streak.lastActive === t) return state.streak;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let current;
  if (state.streak.lastActive === yesterday) current = state.streak.current + 1;
  else current = 1;
  return { current, longest: Math.max(current, state.streak.longest || 0), lastActive: t };
};

// =============== TOPIC HELPERS ===============

const findTopicMeta = (topicId) => ALL_TOPICS.find(t => t.id === topicId);

const nextSuggestedTopic = (state) => {
  // Find first not-started or in-progress topic in declared order
  return ALL_TOPICS.find(t => state.topics[t.id]?.status !== 'completed');
};

// =============== STYLES ===============

const fontImport = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
`;

const tokens = {
  bg: '#0e0d0b',
  bgSoft: '#141210',
  card: '#191614',
  cardHover: '#1f1c19',
  border: '#2a2622',
  borderStrong: '#3a342f',
  text: '#f3ede2',
  textMuted: '#8a8478',
  textDim: '#5a544c',
  ai: '#c8ff3d',
  web3: '#ff9233',
  success: '#7dd58c',
  danger: '#ff6b6b',
};

// =============== ROOT APP ===============

export default function App() {
  const [state, setState, loaded] = useStorage();
  const [section, setSection] = useState('dashboard');
  const [activeTopic, setActiveTopic] = useState(null);

  if (!loaded || !state) {
    return (
      <div style={{ ...rootStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={20} className="animate-spin" style={{ color: tokens.textMuted }} />
      </div>
    );
  }

  const stats = computeStats(state);

  const updateTopic = (topicId, partial) => {
    setState(s => ({
      ...s,
      topics: { ...s.topics, [topicId]: { ...s.topics[topicId], ...partial } },
      streak: updateStreak(s),
    }));
  };

  const sections = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'paths', label: 'Learning Paths', icon: GitBranch },
    { id: 'today', label: 'Today', icon: Sun },
    { id: 'knowledge', label: 'Knowledge Vault', icon: BookOpen },
    { id: 'bootcamps', label: 'Bootcamps', icon: GraduationCap },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'mentor', label: 'AI Mentor', icon: Sparkles },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
  ];

  return (
    <>
      <style>{fontImport}</style>
      <style>{globalCss}</style>
      <div style={rootStyle}>
        <Sidebar sections={sections} active={section} onChange={setSection} stats={stats} profile={state.profile} />
        <main style={mainStyle}>
          {section === 'dashboard' && <Dashboard state={state} setState={setState} stats={stats} onOpenTopic={setActiveTopic} onNav={setSection} />}
          {section === 'paths' && <LearningPaths state={state} updateTopic={updateTopic} onOpenTopic={setActiveTopic} onNav={setSection} />}
          {section === 'today' && <Today state={state} setState={setState} />}
          {section === 'knowledge' && <Knowledge state={state} setState={setState} onOpenTopic={setActiveTopic} />}
          {section === 'bootcamps' && <Bootcamps state={state} setState={setState} onOpenTopic={setActiveTopic} />}
          {section === 'projects' && <Projects state={state} setState={setState} />}
          {section === 'mentor' && <Mentor state={state} setState={setState} />}
          {section === 'progress' && <Progress state={state} stats={stats} />}
        </main>
        {activeTopic && (
          <TopicDrawer
            topicId={activeTopic}
            state={state}
            updateTopic={updateTopic}
            onClose={() => setActiveTopic(null)}
            setState={setState}
          />
        )}
      </div>
    </>
  );
}

// =============== SIDEBAR ===============

function Sidebar({ sections, active, onChange, stats, profile }) {
  return (
    <aside style={sidebarStyle}>
      <div style={{ padding: '28px 24px 36px' }}>
        <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 28, lineHeight: 1, letterSpacing: '-0.01em' }}>
          Learning <em style={{ color: tokens.ai }}>OS</em>
        </div>
        <div style={{ color: tokens.textDim, fontSize: 11, marginTop: 6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {profile.name || 'Personal'} · AI × Web3
        </div>
      </div>

      <nav style={{ flex: 1, padding: '0 12px' }}>
        {sections.map(s => {
          const Icon = s.icon;
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onChange(s.id)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 8, border: 'none',
                background: isActive ? tokens.cardHover : 'transparent',
                color: isActive ? tokens.text : tokens.textMuted,
                cursor: 'pointer', fontSize: 13.5, fontWeight: 400,
                fontFamily: 'Geist, sans-serif', textAlign: 'left',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = tokens.text; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = tokens.textMuted; }}
            >
              <Icon size={15} />
              {s.label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: '20px 24px', borderTop: `1px solid ${tokens.border}` }}>
        <div style={{ fontSize: 10, color: tokens.textDim, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          Status
        </div>
        <div style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 22, color: tokens.text }}>
          {stats.level}
        </div>
        <div style={{ fontSize: 11, color: tokens.textMuted, marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>
          {stats.completed}/{stats.total} topics · {formatHours(stats.totalHours)}h
        </div>
      </div>
    </aside>
  );
}

// =============== DASHBOARD ===============

function Dashboard({ state, stats, onOpenTopic, onNav, setState }) {
  const nextTopic = nextSuggestedTopic(state);
  const recentDaily = state.dailyLog.slice(-3).reverse();
  const activeProjects = state.projects.filter(p => p.status !== 'shipped').slice(0, 3);
  const currentWeek = getWeekKey();
  const weekGoals = state.weeklyGoals.filter(g => g.weekOf === currentWeek);

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 1280 }}>
      <Header
        eyebrow={`Day ${daysSince(state.profile.startDate)} of the journey`}
        title="The Lab"
        subtitle="Where the work happens. Read. Build. Ship. Repeat."
      />

      {/* Top stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 36 }}>
        <StatCard
          label="Streak"
          value={state.streak.current}
          unit="days"
          icon={Flame}
          accent={tokens.ai}
          sub={`Longest: ${state.streak.longest || 0}`}
        />
        <StatCard
          label="Hours Studied"
          value={formatHours(stats.totalHours)}
          unit="h"
          icon={Clock}
          sub={`Goal: ${state.profile.weeklyHourGoal}h/wk`}
        />
        <StatCard
          label="Topics Completed"
          value={stats.completed}
          unit={`/ ${stats.total}`}
          icon={Check}
          sub={`${stats.pct}% complete`}
        />
        <StatCard
          label="Active Projects"
          value={stats.activeProjects}
          unit=""
          icon={FolderGit2}
          accent={tokens.web3}
          sub={`Total: ${stats.projects}`}
        />
      </div>

      {/* Two-column main */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, marginTop: 28 }}>
        {/* Next Lesson - hero card */}
        <Card style={{ padding: 32, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: 200, height: 200,
            background: `radial-gradient(circle at center, ${tokens.ai}15 0%, transparent 70%)` }} />
          <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Next Lesson
          </div>
          {nextTopic ? (
            <>
              <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 44, lineHeight: 1.05, margin: '12px 0 8px', maxWidth: '90%' }}>
                {nextTopic.name}
              </div>
              <div style={{ fontSize: 13, color: tokens.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
                {PATHS[nextTopic.pathId].label} → {PATHS[nextTopic.pathId].categories.find(c => c.id === nextTopic.categoryId).label}
              </div>
              <div style={{ marginTop: 28, display: 'flex', gap: 10 }}>
                <button onClick={() => onOpenTopic(nextTopic.id)} style={primaryBtn}>
                  Start lesson <ArrowUpRight size={14} />
                </button>
                <button onClick={() => onNav('paths')} style={ghostBtn}>
                  See path
                </button>
              </div>
            </>
          ) : (
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, marginTop: 12, fontStyle: 'italic' }}>
              You've completed everything. Ship something new.
            </div>
          )}
        </Card>

        {/* Path progress */}
        <Card style={{ padding: 28 }}>
          <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Paths
          </div>
          <div style={{ marginTop: 20 }}>
            <PathBar label="AI" pct={stats.aiPct} accent={tokens.ai} icon={Brain} />
            <div style={{ height: 22 }} />
            <PathBar label="Web3" pct={stats.w3Pct} accent={tokens.web3} icon={Coins} />
          </div>
        </Card>
      </div>

      {/* Weekly goals + recent activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 20 }}>
        <Card style={{ padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              This Week's Goals
            </div>
            <button onClick={() => addQuickGoal(setState)} style={iconBtnSm}><Plus size={13} /></button>
          </div>
          <div style={{ marginTop: 18 }}>
            {weekGoals.length === 0 && (
              <div style={{ color: tokens.textDim, fontSize: 13, fontStyle: 'italic', fontFamily: 'Instrument Serif, serif' }}>
                Set 2-3 goals for the week.
              </div>
            )}
            {weekGoals.map(g => (
              <GoalRow key={g.id} goal={g} setState={setState} />
            ))}
          </div>
        </Card>

        <Card style={{ padding: 28 }}>
          <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Recent Sessions
          </div>
          <div style={{ marginTop: 18 }}>
            {recentDaily.length === 0 && (
              <div style={{ color: tokens.textDim, fontSize: 13, fontStyle: 'italic', fontFamily: 'Instrument Serif, serif' }}>
                Log your first session in Today.
              </div>
            )}
            {recentDaily.map((d, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: i < recentDaily.length - 1 ? `1px solid ${tokens.border}` : 'none' }}>
                <div style={{ fontSize: 11, color: tokens.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
                  {d.date} · {d.hours}h
                </div>
                <div style={{ fontSize: 14, marginTop: 2 }}>{d.concept || <span style={{ color: tokens.textDim }}>—</span>}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Active projects */}
      {activeProjects.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <Card style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Active Projects
              </div>
              <button onClick={() => onNav('projects')} style={{ ...ghostBtn, padding: '6px 12px', fontSize: 12 }}>
                View all <ChevronRight size={12} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 18 }}>
              {activeProjects.map(p => (
                <div key={p.id} style={{ padding: 16, border: `1px solid ${tokens.border}`, borderRadius: 8 }}>
                  <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 20 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: tokens.textMuted, marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>
                    {p.topic} · {p.status}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, unit, icon: Icon, accent = tokens.text, sub }) {
  return (
    <Card style={{ padding: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {label}
        </div>
        <Icon size={14} style={{ color: accent }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 14 }}>
        <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 40, lineHeight: 1, color: accent }}>
          {value}
        </div>
        <div style={{ fontSize: 12, color: tokens.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
          {unit}
        </div>
      </div>
      {sub && <div style={{ fontSize: 11, color: tokens.textDim, marginTop: 8 }}>{sub}</div>}
    </Card>
  );
}

function PathBar({ label, pct, accent, icon: Icon }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon size={14} style={{ color: accent }} />
          <span style={{ fontSize: 13 }}>{label}</span>
        </div>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: tokens.textMuted }}>{pct}%</span>
      </div>
      <div style={{ height: 6, background: tokens.bgSoft, borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: accent, transition: 'width 0.4s ease' }} />
      </div>
    </div>
  );
}

function GoalRow({ goal, setState }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0' }}>
      <button
        onClick={() => setState(s => ({
          ...s,
          weeklyGoals: s.weeklyGoals.map(g => g.id === goal.id ? { ...g, done: !g.done } : g)
        }))}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 2, marginTop: 2 }}
      >
        {goal.done ? <Check size={14} style={{ color: tokens.success }} /> : <Circle size={14} style={{ color: tokens.textMuted }} />}
      </button>
      <input
        value={goal.text}
        onChange={e => setState(s => ({
          ...s,
          weeklyGoals: s.weeklyGoals.map(g => g.id === goal.id ? { ...g, text: e.target.value } : g)
        }))}
        style={{ flex: 1, background: 'transparent', border: 'none', color: tokens.text, fontSize: 13,
          fontFamily: 'Geist, sans-serif', outline: 'none',
          textDecoration: goal.done ? 'line-through' : 'none', opacity: goal.done ? 0.5 : 1 }}
      />
      <button
        onClick={() => setState(s => ({ ...s, weeklyGoals: s.weeklyGoals.filter(g => g.id !== goal.id) }))}
        style={{ background: 'transparent', border: 'none', color: tokens.textDim, cursor: 'pointer' }}
      >
        <X size={12} />
      </button>
    </div>
  );
}

function getWeekKey() {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff)).toISOString().slice(0, 10);
}

function daysSince(iso) {
  if (!iso) return 1;
  return Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 86400000) + 1);
}

function addQuickGoal(setState) {
  setState(s => ({
    ...s,
    weeklyGoals: [...s.weeklyGoals, { id: Date.now().toString(), text: 'New goal', done: false, weekOf: getWeekKey() }]
  }));
}

// =============== LEARNING PATHS ===============

function LearningPaths({ state, onOpenTopic, onNav }) {
  const [activePath, setActivePath] = useState('ai');
  const path = PATHS[activePath];
  const PathIcon = path.icon;

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 1280 }}>
      <Header
        eyebrow="Roadmap"
        title="Learning Paths"
        subtitle="The full curriculum. Pick a topic to dive in."
      />

      <div style={{ display: 'flex', gap: 8, marginTop: 32 }}>
        {Object.entries(PATHS).map(([id, p]) => {
          const Icon = p.icon;
          const isActive = activePath === id;
          return (
            <button
              key={id}
              onClick={() => setActivePath(id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 18px',
                background: isActive ? p.accentSoft : 'transparent',
                border: `1px solid ${isActive ? p.accent : tokens.border}`,
                color: isActive ? p.accent : tokens.textMuted,
                borderRadius: 999, cursor: 'pointer', fontSize: 13,
                fontFamily: 'Geist, sans-serif', transition: 'all 0.15s',
              }}
            >
              <Icon size={14} />
              {p.label} Path
            </button>
          );
        })}
      </div>

      {path.intro && (
        <div style={{ marginTop: 28, padding: '20px 24px', background: tokens.bgSoft,
          borderLeft: `2px solid ${path.accent}`, borderRadius: '0 6px 6px 0' }}>
          <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.12em',
            textTransform: 'uppercase', marginBottom: 8, fontFamily: 'JetBrains Mono, monospace' }}>
            The Instructor
          </div>
          <div style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic',
            fontSize: 18, lineHeight: 1.5, color: tokens.text, maxWidth: 720 }}>
            {path.intro}
          </div>
        </div>
      )}

      {path.featuredCourses && path.featuredCourses.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.12em',
            textTransform: 'uppercase', marginBottom: 12, fontFamily: 'JetBrains Mono, monospace' }}>
            Featured Curriculum {path.featuredCourses.length > 1 ? `(${path.featuredCourses.length})` : ''}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {path.featuredCourses.map((course, i) => (
              <button key={i} onClick={() => onNav && onNav('bootcamps')}
                style={{
                  display: 'block', textAlign: 'left', width: '100%',
                  color: tokens.text, fontFamily: 'inherit',
                  background: tokens.card,
                  border: `1px solid ${tokens.border}`,
                  borderLeft: `3px solid ${path.accent}`,
                  borderRadius: 10, padding: '24px 28px',
                  transition: 'all 0.15s', cursor: 'pointer',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = tokens.cardHover; }}
                onMouseLeave={e => { e.currentTarget.style.background = tokens.card; }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 28, lineHeight: 1.1 }}>
                      {course.title}
                    </div>
                    <div style={{ fontSize: 12, color: tokens.textMuted, marginTop: 6,
                      fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.02em' }}>
                      {course.author}{course.duration ? ` · ${course.duration}` : ''}
                    </div>
                    {course.description && (
                      <div style={{ fontSize: 13.5, lineHeight: 1.6, color: tokens.text, marginTop: 14,
                        maxWidth: 720 }}>
                        {course.description}
                      </div>
                    )}
                    {course.covers && course.covers.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
                        {course.covers.map((c, j) => (
                          <span key={j} style={{ padding: '4px 10px',
                            background: tokens.bgSoft, border: `1px solid ${tokens.border}`,
                            borderRadius: 999, fontSize: 10.5, color: tokens.textMuted,
                            fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.04em' }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: path.accent,
                    fontSize: 12, fontFamily: 'Geist, sans-serif', flexShrink: 0, marginTop: 4 }}>
                    Track weekly <ArrowUpRight size={12} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: 40 }}>
        {path.categories.map((cat, ci) => {
          const completedInCat = cat.topics.filter(t => state.topics[t.id]?.status === 'completed').length;
          return (
            <div key={cat.id} style={{ marginBottom: 48 }}>
              <div style={{ marginBottom: 18, paddingBottom: 14, borderBottom: `1px solid ${tokens.border}` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 10, color: tokens.textDim, fontFamily: 'JetBrains Mono, monospace',
                      letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                      Phase {String(ci + 1).padStart(2, '0')}
                    </div>
                    <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, lineHeight: 1, marginTop: 6 }}>
                      {cat.label}
                    </div>
                    {cat.intro && (
                      <div style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic',
                        color: tokens.textMuted, fontSize: 15, marginTop: 10, maxWidth: 640, lineHeight: 1.5 }}>
                        {cat.intro}
                      </div>
                    )}
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
                    color: tokens.textMuted, paddingTop: 6 }}>
                    {completedInCat}/{cat.topics.length}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
                {cat.topics.map(t => {
                  const ts = state.topics[t.id] || {};
                  return (
                    <TopicCard
                      key={t.id}
                      topic={t}
                      status={ts.status}
                      hours={ts.hours || 0}
                      accent={path.accent}
                      onClick={() => onOpenTopic(t.id)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TopicCard({ topic, status, hours, accent, onClick }) {
  const StatusIcon = status === 'completed' ? Check : status === 'in-progress' ? CircleDot : Circle;
  const statusColor = status === 'completed' ? tokens.success : status === 'in-progress' ? accent : tokens.textDim;

  return (
    <button
      onClick={onClick}
      style={{
        textAlign: 'left', background: tokens.card, border: `1px solid ${tokens.border}`,
        borderRadius: 10, padding: 18, cursor: 'pointer', color: tokens.text,
        fontFamily: 'Geist, sans-serif', transition: 'all 0.15s',
        display: 'flex', flexDirection: 'column', gap: 14, minHeight: 110,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = tokens.borderStrong;
        e.currentTarget.style.background = tokens.cardHover;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = tokens.border;
        e.currentTarget.style.background = tokens.card;
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <StatusIcon size={14} style={{ color: statusColor }} />
        {hours > 0 && (
          <span style={{ fontSize: 10, color: tokens.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
            {formatHours(hours)}h
          </span>
        )}
      </div>
      <div>
        <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 22, lineHeight: 1.1 }}>
          {topic.name}
        </div>
        {topic.suggestion && (
          <div style={{ fontSize: 11, color: tokens.textMuted, marginTop: 6, fontFamily: 'JetBrains Mono, monospace' }}>
            → {topic.suggestion}
          </div>
        )}
      </div>
    </button>
  );
}

// =============== TOPIC DRAWER ===============

function TopicDrawer({ topicId, state, updateTopic, onClose, setState }) {
  const meta = findTopicMeta(topicId);
  const topic = state.topics[topicId] || {};
  const path = PATHS[meta.pathId];
  const phaseLabel = path.categories.find(c => c.id === meta.categoryId)?.label || '';
  const [generating, setGenerating] = useState(false);

  const generateAiNotes = async () => {
    setGenerating(true);
    try {
      const systemPrompt = `You are an expert instructor creating a quick-study card for a beginner-to-intermediate learner.

Topic: "${meta.name}"
Part of: ${path.label} path → ${phaseLabel} phase

Generate a study card. Return ONLY valid JSON, no markdown fences, no preamble, no commentary:
{
  "plainEnglish": "2-3 sentences. What this is, in everyday language. Include one good analogy.",
  "whyItMatters": "2-3 sentences. Why learn this — concrete practical value.",
  "bigIdea": "ONE sentence: the mental model that makes everything click.",
  "keyConcepts": ["concept — one-line explanation", "concept — one-line explanation", "concept — one-line explanation", "concept — one-line explanation"],
  "commonPitfalls": ["specific mistake — and what to do instead", "specific mistake — and what to do instead", "specific mistake — and what to do instead"],
  "firstStep": "One concrete tiny action the learner can do RIGHT NOW. 1-2 sentences."
}

Style: concise, direct, no filler. Simple language. Define technical terms inline when essential.`;

      const response = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1200,
          system: systemPrompt,
          messages: [{ role: 'user', content: `Generate the easy-learning study card for "${meta.name}".` }],
        }),
      });
      const data = await response.json();
      const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
      const cleaned = text.replace(/```json|```/g, '').trim();
      // Extract JSON if there's surrounding text
      const jsonStart = cleaned.indexOf('{');
      const jsonEnd = cleaned.lastIndexOf('}');
      const jsonStr = (jsonStart >= 0 && jsonEnd > jsonStart) ? cleaned.slice(jsonStart, jsonEnd + 1) : cleaned;
      const parsed = JSON.parse(jsonStr);
      updateTopic(topicId, {
        aiNotes: { ...parsed, generatedAt: new Date().toISOString() }
      });
    } catch (e) {
      alert(`Couldn't generate notes: ${e.message}. Try again in a moment.`);
    } finally {
      setGenerating(false);
    }
  };

  const setStatus = (status) => {
    updateTopic(topicId, {
      status,
      completedAt: status === 'completed' ? new Date().toISOString() : null,
    });
  };

  const addHours = (h) => updateTopic(topicId, { hours: (topic.hours || 0) + h });

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 50, display: 'flex', justifyContent: 'flex-end' }}
      onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 560, maxWidth: '95vw', background: tokens.bg,
          borderLeft: `1px solid ${tokens.border}`, padding: '32px 36px',
          overflowY: 'auto', fontFamily: 'Geist, sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, color: path.accent, fontFamily: 'JetBrains Mono, monospace',
              textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {path.label} · {path.categories.find(c => c.id === meta.categoryId).label}
            </div>
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 46, lineHeight: 1, marginTop: 8 }}>
              {meta.name}
            </div>
          </div>
          <button onClick={onClose} style={iconBtn}><X size={16} /></button>
        </div>

        {/* Status */}
        <div style={{ marginTop: 32 }}>
          <Label>Status</Label>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {[
              { id: 'not-started', label: 'Not started' },
              { id: 'in-progress', label: 'In progress' },
              { id: 'completed', label: 'Completed' },
            ].map(s => (
              <button
                key={s.id}
                onClick={() => setStatus(s.id)}
                style={{
                  padding: '7px 14px',
                  background: topic.status === s.id ? path.accentSoft : 'transparent',
                  border: `1px solid ${topic.status === s.id ? path.accent : tokens.border}`,
                  color: topic.status === s.id ? path.accent : tokens.textMuted,
                  borderRadius: 999, cursor: 'pointer', fontSize: 12,
                  fontFamily: 'Geist, sans-serif',
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hours */}
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <Label>Time Invested</Label>
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, marginTop: 4 }}>
              {formatHours(topic.hours || 0)}<span style={{ fontSize: 16, color: tokens.textMuted }}>h</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {[0.5, 1, 2].map(h => (
              <button key={h} onClick={() => addHours(h)} style={{ ...chipBtn, color: path.accent, borderColor: tokens.border }}>
                +{h}h
              </button>
            ))}
          </div>
        </div>

        {/* Mini project suggestion */}
        {meta.suggestion && (
          <div style={{ marginTop: 28, padding: 18, background: tokens.card, border: `1px dashed ${tokens.borderStrong}`,
            borderRadius: 8 }}>
            <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Suggested Mini-Project
            </div>
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 24, marginTop: 6 }}>
              {meta.suggestion}
            </div>
            <button
              onClick={() => {
                setState(s => ({
                  ...s,
                  projects: [...s.projects, {
                    id: Date.now().toString(),
                    name: meta.suggestion,
                    topic: meta.name,
                    github: '', demo: '', learnings: '',
                    status: 'planning',
                    createdAt: new Date().toISOString(),
                  }]
                }));
                onClose();
              }}
              style={{ ...ghostBtn, marginTop: 12, fontSize: 12 }}
            >
              <Plus size={12} /> Start project
            </button>
          </div>
        )}

        {/* AI Easy-Learning Guide */}
        <div style={{ marginTop: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Label>Easy-Learning Guide</Label>
            {topic.aiNotes && (
              <button onClick={generateAiNotes} disabled={generating}
                style={{ background: 'transparent', border: 'none', color: tokens.textMuted,
                  fontSize: 11, cursor: generating ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', gap: 5,
                  fontFamily: 'JetBrains Mono, monospace', opacity: generating ? 0.5 : 1 }}>
                {generating ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />}
                {generating ? 'Generating...' : 'Regenerate'}
              </button>
            )}
          </div>

          {!topic.aiNotes && !generating && (
            <button onClick={generateAiNotes}
              style={{ width: '100%', padding: '18px 20px',
                background: path.accentSoft, border: `1px solid ${path.accent}`,
                color: path.accent, borderRadius: 8, cursor: 'pointer',
                fontSize: 13, fontFamily: 'Geist, sans-serif', display: 'flex',
                alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.15s' }}>
              <Sparkles size={14} />
              Generate easy-learning notes for {meta.name}
            </button>
          )}

          {generating && !topic.aiNotes && (
            <div style={{ padding: 24, background: tokens.card, border: `1px solid ${tokens.border}`,
              borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 10, color: tokens.textMuted, fontSize: 13 }}>
              <Loader2 size={14} className="animate-spin" />
              Crafting your study guide...
            </div>
          )}

          {topic.aiNotes && (
            <div style={{ background: tokens.card, border: `1px solid ${tokens.border}`,
              borderRadius: 10, padding: 22 }}>
              {[
                { title: 'In Plain English', content: topic.aiNotes.plainEnglish, type: 'text' },
                { title: 'Why It Matters', content: topic.aiNotes.whyItMatters, type: 'text' },
                { title: 'The Big Idea', content: topic.aiNotes.bigIdea, type: 'highlight' },
                { title: 'Key Concepts', content: topic.aiNotes.keyConcepts, type: 'list' },
                { title: 'Common Pitfalls', content: topic.aiNotes.commonPitfalls, type: 'list' },
                { title: 'Your First Step', content: topic.aiNotes.firstStep, type: 'action' },
              ].map((s, i) => (
                <div key={i} style={{ marginTop: i > 0 ? 20 : 0 }}>
                  <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.12em',
                    textTransform: 'uppercase', marginBottom: 8, fontFamily: 'JetBrains Mono, monospace' }}>
                    {s.title}
                  </div>
                  {s.type === 'text' && (
                    <div style={{ fontSize: 13.5, lineHeight: 1.65, color: tokens.text }}>
                      {s.content || ''}
                    </div>
                  )}
                  {s.type === 'highlight' && (
                    <div style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic',
                      fontSize: 19, lineHeight: 1.4, color: tokens.text, paddingLeft: 14,
                      borderLeft: `2px solid ${path.accent}` }}>
                      {s.content || ''}
                    </div>
                  )}
                  {s.type === 'list' && (
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                      {(Array.isArray(s.content) ? s.content : []).map((item, j) => (
                        <li key={j} style={{ fontSize: 13, lineHeight: 1.6, color: tokens.text,
                          padding: '5px 0 5px 18px', position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, top: 5, color: path.accent,
                            fontFamily: 'JetBrains Mono, monospace' }}>→</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.type === 'action' && (
                    <div style={{ padding: '14px 16px', background: path.accentSoft,
                      borderRadius: 6, fontSize: 13.5, lineHeight: 1.55, color: tokens.text }}>
                      {s.content || ''}
                    </div>
                  )}
                </div>
              ))}

              <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${tokens.border}`,
                fontSize: 10, color: tokens.textDim, fontFamily: 'JetBrains Mono, monospace',
                letterSpacing: '0.08em' }}>
                AI-generated · {new Date(topic.aiNotes.generatedAt).toLocaleDateString()}
              </div>
            </div>
          )}
        </div>

        {/* Resources */}
        <div style={{ marginTop: 28 }}>
          <Label>Resource Library</Label>
          <div style={{ marginTop: 10 }}>
            {[
              { k: 'video', l: 'Best Video' },
              { k: 'course', l: 'Best Course' },
              { k: 'docs', l: 'Best Documentation' },
              { k: 'article', l: 'Best Article' },
              { k: 'github', l: 'Best GitHub Project' },
            ].map(r => (
              <ResourceInput
                key={r.k}
                label={r.l}
                value={topic.resources?.[r.k] || ''}
                onChange={v => updateTopic(topicId, {
                  resources: { ...(topic.resources || {}), [r.k]: v }
                })}
              />
            ))}
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginTop: 28 }}>
          <Label>Notes</Label>
          <textarea
            value={topic.notes || ''}
            onChange={e => updateTopic(topicId, { notes: e.target.value })}
            placeholder="What did you learn? Key concepts, gotchas, questions to revisit..."
            style={{
              width: '100%', minHeight: 160, marginTop: 8, padding: 14,
              background: tokens.card, border: `1px solid ${tokens.border}`,
              borderRadius: 8, color: tokens.text, fontFamily: 'Geist, sans-serif',
              fontSize: 13.5, lineHeight: 1.6, resize: 'vertical', outline: 'none',
            }}
            onFocus={e => e.target.style.borderColor = tokens.borderStrong}
            onBlur={e => e.target.style.borderColor = tokens.border}
          />
        </div>
      </div>
    </div>
  );
}

function ResourceInput({ label, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
      <div style={{ width: 130, fontSize: 12, color: tokens.textMuted, flexShrink: 0 }}>{label}</div>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Paste link..."
        style={{
          flex: 1, padding: '8px 12px', background: tokens.card,
          border: `1px solid ${tokens.border}`, borderRadius: 6,
          color: tokens.text, fontFamily: 'JetBrains Mono, monospace',
          fontSize: 12, outline: 'none',
        }}
      />
      {value && (
        <a href={value} target="_blank" rel="noopener noreferrer"
          style={{ color: tokens.textMuted, padding: 6 }}>
          <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
}

// =============== TODAY ===============

function Today({ state, setState }) {
  const t = today();
  const existing = state.dailyLog.find(d => d.date === t);
  const [entry, setEntry] = useState(existing || {
    date: t, concept: '', challenge: '', miniProject: '', hours: 1, notes: ''
  });

  useEffect(() => {
    if (existing) setEntry(existing);
  }, [existing?.date]);

  const save = () => {
    setState(s => {
      const others = s.dailyLog.filter(d => d.date !== t);
      return {
        ...s,
        dailyLog: [...others, entry].sort((a, b) => a.date.localeCompare(b.date)),
        streak: updateStreak(s),
      };
    });
  };

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 800 }}>
      <Header
        eyebrow={new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        title="Today's Session"
        subtitle="One concept. One challenge. One thing built. Daily compound interest."
      />

      <div style={{ marginTop: 36, display: 'grid', gap: 22 }}>
        <Field
          label="01 — Concept learned"
          value={entry.concept}
          onChange={v => setEntry({ ...entry, concept: v })}
          placeholder="The one idea I want to remember from today..."
        />
        <Field
          label="02 — Challenge completed"
          value={entry.challenge}
          onChange={v => setEntry({ ...entry, challenge: v })}
          placeholder="A small problem I solved..."
        />
        <Field
          label="03 — Mini-project progress"
          value={entry.miniProject}
          onChange={v => setEntry({ ...entry, miniProject: v })}
          placeholder="What I built or shipped today..."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          <div>
            <Label>04 — Hours studied</Label>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, alignItems: 'center' }}>
              <input
                type="number" min="0" step="0.5"
                value={entry.hours}
                onChange={e => setEntry({ ...entry, hours: parseFloat(e.target.value) || 0 })}
                style={{
                  width: 120, padding: '10px 14px', background: tokens.card,
                  border: `1px solid ${tokens.border}`, borderRadius: 6,
                  color: tokens.text, fontFamily: 'Instrument Serif, serif',
                  fontSize: 24, outline: 'none',
                }}
              />
              <span style={{ color: tokens.textMuted, fontSize: 13 }}>hours</span>
            </div>
          </div>
        </div>

        <Field
          label="05 — Reflections"
          value={entry.notes}
          onChange={v => setEntry({ ...entry, notes: v })}
          placeholder="Friction. Wins. Questions for tomorrow..."
          multiline
        />

        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          <button onClick={save} style={primaryBtn}>
            <Check size={14} /> {existing ? 'Update session' : 'Record session'}
          </button>
          {existing && (
            <div style={{ fontSize: 12, color: tokens.textMuted, alignSelf: 'center', fontFamily: 'JetBrains Mono, monospace' }}>
              Logged earlier today
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, multiline }) {
  const Component = multiline ? 'textarea' : 'input';
  return (
    <div>
      <Label>{label}</Label>
      <Component
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', marginTop: 10,
          padding: multiline ? 14 : '12px 14px',
          minHeight: multiline ? 100 : 'auto',
          background: 'transparent',
          border: 'none',
          borderBottom: `1px solid ${tokens.border}`,
          color: tokens.text,
          fontFamily: multiline ? 'Geist, sans-serif' : 'Instrument Serif, serif',
          fontSize: multiline ? 14 : 20, lineHeight: multiline ? 1.6 : 1.3,
          resize: multiline ? 'vertical' : 'none', outline: 'none',
        }}
        onFocus={e => e.target.style.borderBottomColor = tokens.borderStrong}
        onBlur={e => e.target.style.borderBottomColor = tokens.border}
      />
    </div>
  );
}

// =============== KNOWLEDGE VAULT ===============

function Knowledge({ state, setState, onOpenTopic }) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('notes'); // notes | snippets

  const notesData = useMemo(() => {
    return ALL_TOPICS
      .filter(t => state.topics[t.id]?.notes)
      .map(t => ({ topicId: t.id, name: t.name, pathId: t.pathId, notes: state.topics[t.id].notes }))
      .filter(n => !query || n.notes.toLowerCase().includes(query.toLowerCase()) || n.name.toLowerCase().includes(query.toLowerCase()));
  }, [state.topics, query]);

  const snippets = useMemo(() => {
    return state.snippets.filter(s =>
      !query || s.title.toLowerCase().includes(query.toLowerCase()) || s.code.toLowerCase().includes(query.toLowerCase())
    );
  }, [state.snippets, query]);

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 1200 }}>
      <Header
        eyebrow="Library"
        title="Knowledge Vault"
        subtitle="Every note, every snippet. Searchable."
      />

      <div style={{ marginTop: 32, display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 14px', background: tokens.card,
          border: `1px solid ${tokens.border}`, borderRadius: 8 }}>
          <Search size={14} style={{ color: tokens.textMuted }} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search notes and snippets..."
            style={{ flex: 1, background: 'transparent', border: 'none', color: tokens.text,
              fontSize: 13, fontFamily: 'Geist, sans-serif', outline: 'none' }}
          />
        </div>
        <div style={{ display: 'flex', gap: 4, padding: 4, background: tokens.card, borderRadius: 8, border: `1px solid ${tokens.border}` }}>
          {[{ id: 'notes', l: 'Notes' }, { id: 'snippets', l: 'Snippets' }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{
                padding: '7px 14px', fontSize: 12, fontFamily: 'Geist, sans-serif',
                background: tab === t.id ? tokens.bgSoft : 'transparent',
                color: tab === t.id ? tokens.text : tokens.textMuted,
                border: 'none', borderRadius: 5, cursor: 'pointer'
              }}>
              {t.l}
            </button>
          ))}
        </div>
      </div>

      {tab === 'notes' && (
        <div style={{ marginTop: 28, columnCount: 2, columnGap: 20 }}>
          {notesData.length === 0 && (
            <div style={{ color: tokens.textDim, fontFamily: 'Instrument Serif, serif',
              fontStyle: 'italic', fontSize: 18 }}>
              No notes yet. Write something in a topic.
            </div>
          )}
          {notesData.map(n => {
            const accent = PATHS[n.pathId].accent;
            return (
              <div key={n.topicId} style={{ breakInside: 'avoid', marginBottom: 20 }}>
                <div onClick={() => onOpenTopic(n.topicId)}
                  style={{ background: tokens.card, border: `1px solid ${tokens.border}`,
                    borderRadius: 10, padding: 20, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 22 }}>{n.name}</div>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent }} />
                  </div>
                  <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.6, color: tokens.textMuted,
                    whiteSpace: 'pre-wrap', maxHeight: 240, overflow: 'hidden' }}>
                    {n.notes}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'snippets' && (
        <div style={{ marginTop: 28 }}>
          <button onClick={() => {
            const title = window.prompt('Snippet title (e.g., "Solidity reentrancy guard")');
            if (!title) return;
            setState(s => ({
              ...s,
              snippets: [...s.snippets, { id: Date.now().toString(), title, code: '', lang: 'python', createdAt: new Date().toISOString() }]
            }));
          }} style={{ ...ghostBtn, marginBottom: 20 }}>
            <Plus size={13} /> Add snippet
          </button>
          {snippets.length === 0 && (
            <div style={{ color: tokens.textDim, fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontSize: 18 }}>
              No snippets yet.
            </div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {snippets.map(snip => (
              <SnippetCard key={snip.id} snippet={snip} setState={setState} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SnippetCard({ snippet, setState }) {
  return (
    <div style={{ background: tokens.card, border: `1px solid ${tokens.border}`, borderRadius: 10, padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <input
          value={snippet.title}
          onChange={e => setState(s => ({
            ...s,
            snippets: s.snippets.map(sn => sn.id === snippet.id ? { ...sn, title: e.target.value } : sn)
          }))}
          style={{ flex: 1, background: 'transparent', border: 'none', color: tokens.text,
            fontFamily: 'Instrument Serif, serif', fontSize: 18, outline: 'none' }}
        />
        <button onClick={() => setState(s => ({ ...s, snippets: s.snippets.filter(sn => sn.id !== snippet.id) }))}
          style={iconBtnSm}><Trash2 size={11} /></button>
      </div>
      <textarea
        value={snippet.code}
        onChange={e => setState(s => ({
          ...s,
          snippets: s.snippets.map(sn => sn.id === snippet.id ? { ...sn, code: e.target.value } : sn)
        }))}
        placeholder="// code here"
        style={{ width: '100%', minHeight: 120, padding: 12, background: tokens.bgSoft,
          border: `1px solid ${tokens.border}`, borderRadius: 6, color: tokens.text,
          fontFamily: 'JetBrains Mono, monospace', fontSize: 12, lineHeight: 1.5,
          resize: 'vertical', outline: 'none' }}
      />
    </div>
  );
}

// =============== PROJECTS ===============

function Projects({ state, setState }) {
  const [editing, setEditing] = useState(null);

  const addProject = () => {
    const name = window.prompt('Project name');
    if (!name) return;
    const p = {
      id: Date.now().toString(),
      name, topic: '', github: '', demo: '', learnings: '',
      status: 'planning', createdAt: new Date().toISOString(),
    };
    setState(s => ({ ...s, projects: [...s.projects, p] }));
    setEditing(p.id);
  };

  const updateProject = (id, partial) => {
    setState(s => ({ ...s, projects: s.projects.map(p => p.id === id ? { ...p, ...partial } : p) }));
  };

  const deleteProject = (id) => {
    if (!window.confirm('Delete this project?')) return;
    setState(s => ({ ...s, projects: s.projects.filter(p => p.id !== id) }));
    setEditing(null);
  };

  const STATUSES = ['planning', 'building', 'shipped'];
  const grouped = STATUSES.map(st => ({
    status: st,
    items: state.projects.filter(p => p.status === st),
  }));

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 1280 }}>
      <Header
        eyebrow="Portfolio"
        title="Projects"
        subtitle="Every topic produces something shippable."
      />

      <div style={{ marginTop: 28 }}>
        <button onClick={addProject} style={primaryBtn}>
          <Plus size={14} /> New project
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 36 }}>
        {grouped.map(g => (
          <div key={g.status}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
              borderBottom: `1px solid ${tokens.border}`, paddingBottom: 10, marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: tokens.textMuted, letterSpacing: '0.1em',
                textTransform: 'uppercase' }}>{g.status}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: tokens.textDim }}>
                {g.items.length}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {g.items.map(p => (
                <ProjectCard key={p.id} project={p} onClick={() => setEditing(p.id)} />
              ))}
              {g.items.length === 0 && (
                <div style={{ color: tokens.textDim, fontSize: 12, fontStyle: 'italic',
                  fontFamily: 'Instrument Serif, serif', padding: '8px 0' }}>
                  Empty
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <ProjectEditor
          project={state.projects.find(p => p.id === editing)}
          onClose={() => setEditing(null)}
          onUpdate={partial => updateProject(editing, partial)}
          onDelete={() => deleteProject(editing)}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: tokens.card, border: `1px solid ${tokens.border}`,
      borderRadius: 8, padding: 16, cursor: 'pointer', transition: 'all 0.15s',
    }}
    onMouseEnter={e => { e.currentTarget.style.background = tokens.cardHover; }}
    onMouseLeave={e => { e.currentTarget.style.background = tokens.card; }}>
      <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 20, lineHeight: 1.15 }}>
        {project.name}
      </div>
      {project.topic && (
        <div style={{ fontSize: 11, color: tokens.textMuted, marginTop: 4,
          fontFamily: 'JetBrains Mono, monospace' }}>
          {project.topic}
        </div>
      )}
      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
        {project.github && <Github size={12} style={{ color: tokens.textMuted }} />}
        {project.demo && <ExternalLink size={12} style={{ color: tokens.textMuted }} />}
      </div>
    </div>
  );
}

function ProjectEditor({ project, onClose, onUpdate, onDelete }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 50,
      display: 'flex', justifyContent: 'flex-end' }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()}
        style={{ width: 560, maxWidth: '95vw', background: tokens.bg,
          borderLeft: `1px solid ${tokens.border}`, padding: '32px 36px',
          overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ fontSize: 11, color: tokens.textMuted, letterSpacing: '0.1em',
            textTransform: 'uppercase' }}>Project</div>
          <button onClick={onClose} style={iconBtn}><X size={16} /></button>
        </div>

        <input
          value={project.name}
          onChange={e => onUpdate({ name: e.target.value })}
          style={{ width: '100%', marginTop: 8, background: 'transparent', border: 'none',
            color: tokens.text, fontFamily: 'Instrument Serif, serif', fontSize: 40,
            lineHeight: 1.1, outline: 'none' }}
        />

        <div style={{ marginTop: 28 }}>
          <Label>Status</Label>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {['planning', 'building', 'shipped'].map(s => (
              <button key={s} onClick={() => onUpdate({ status: s })}
                style={{
                  padding: '7px 14px',
                  background: project.status === s ? tokens.cardHover : 'transparent',
                  border: `1px solid ${project.status === s ? tokens.borderStrong : tokens.border}`,
                  color: project.status === s ? tokens.text : tokens.textMuted,
                  borderRadius: 999, cursor: 'pointer', fontSize: 12,
                }}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <Label>Topic / area</Label>
          <input
            value={project.topic}
            onChange={e => onUpdate({ topic: e.target.value })}
            placeholder="e.g. RAG, Solidity, LLMs"
            style={drawerInput}
          />
        </div>

        <div style={{ marginTop: 18 }}>
          <Label>GitHub link</Label>
          <input
            value={project.github}
            onChange={e => onUpdate({ github: e.target.value })}
            placeholder="https://github.com/..."
            style={drawerInput}
          />
        </div>

        <div style={{ marginTop: 18 }}>
          <Label>Demo / live link</Label>
          <input
            value={project.demo}
            onChange={e => onUpdate({ demo: e.target.value })}
            placeholder="https://..."
            style={drawerInput}
          />
        </div>

        <div style={{ marginTop: 18 }}>
          <Label>What I learned</Label>
          <textarea
            value={project.learnings}
            onChange={e => onUpdate({ learnings: e.target.value })}
            placeholder="Key takeaways, gotchas, what I'd do differently..."
            style={{ ...drawerInput, minHeight: 140, resize: 'vertical',
              fontFamily: 'Geist, sans-serif' }}
          />
        </div>

        <div style={{ marginTop: 40, paddingTop: 20, borderTop: `1px solid ${tokens.border}` }}>
          <button onClick={onDelete} style={{
            background: 'transparent', border: `1px solid ${tokens.border}`,
            color: tokens.danger, padding: '8px 14px', borderRadius: 6, fontSize: 12,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <Trash2 size={12} /> Delete project
          </button>
        </div>
      </div>
    </div>
  );
}

// =============== BOOTCAMPS ===============

function Bootcamps({ state, setState, onOpenTopic }) {
  const courseIds = Object.keys(COURSES);
  const [activeCourseId, setActiveCourseId] = useState(courseIds[0]);
  const course = COURSES[activeCourseId];
  const userCourse = state.courses?.[activeCourseId] || { weeks: {} };
  const accent = PATHS[course.pathId]?.accent || tokens.ai;

  const totalWeeks = course.weeks.length;
  const completedWeeks = course.weeks.filter(w => userCourse.weeks[w.num]?.status === 'completed').length;
  const inProgressWeeks = course.weeks.filter(w => userCourse.weeks[w.num]?.status === 'in-progress').length;
  const totalSubtopics = course.weeks.reduce((s, w) => s + w.topics.length, 0);
  const completedSubtopics = course.weeks.reduce((s, w) =>
    s + (userCourse.weeks[w.num]?.topicsDone?.length || 0), 0);
  const pct = totalWeeks ? Math.round((completedWeeks / totalWeeks) * 100) : 0;

  const updateWeek = (weekNum, partial) => {
    setState(s => ({
      ...s,
      courses: {
        ...s.courses,
        [activeCourseId]: {
          ...s.courses[activeCourseId],
          weeks: {
            ...s.courses[activeCourseId].weeks,
            [weekNum]: { ...s.courses[activeCourseId].weeks[weekNum], ...partial }
          }
        }
      },
      streak: updateStreak(s),
    }));
  };

  const toggleTopic = (weekNum, topic) => {
    const current = userCourse.weeks[weekNum]?.topicsDone || [];
    const newDone = current.includes(topic)
      ? current.filter(t => t !== topic)
      : [...current, topic];
    // If completing all topics, also mark week as completed (and vice versa for first-check → in-progress)
    const weekDef = course.weeks.find(w => w.num === weekNum);
    let statusUpdate = {};
    if (newDone.length === weekDef.topics.length) {
      statusUpdate = { status: 'completed', completedAt: new Date().toISOString() };
    } else if (newDone.length > 0 && userCourse.weeks[weekNum]?.status === 'not-started') {
      statusUpdate = { status: 'in-progress' };
    } else if (newDone.length < weekDef.topics.length && userCourse.weeks[weekNum]?.status === 'completed') {
      statusUpdate = { status: 'in-progress', completedAt: null };
    }
    updateWeek(weekNum, { topicsDone: newDone, ...statusUpdate });
  };

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 1100 }}>
      <Header
        eyebrow="Structured Course"
        title="Bootcamps"
        subtitle="Multi-week curricula tracked week-by-week. Pair them with your phase work."
      />

      {/* Course selector (only show if multiple) */}
      {courseIds.length > 1 && (
        <div style={{ display: 'flex', gap: 8, marginTop: 28, flexWrap: 'wrap' }}>
          {courseIds.map(cid => (
            <button key={cid} onClick={() => setActiveCourseId(cid)}
              style={{
                padding: '8px 14px',
                background: activeCourseId === cid ? tokens.cardHover : 'transparent',
                border: `1px solid ${activeCourseId === cid ? tokens.borderStrong : tokens.border}`,
                color: activeCourseId === cid ? tokens.text : tokens.textMuted,
                borderRadius: 999, cursor: 'pointer', fontSize: 12,
              }}>
              {COURSES[cid].title}
            </button>
          ))}
        </div>
      )}

      {/* Course hero card */}
      <div style={{ marginTop: 28, padding: '28px 32px', background: tokens.card,
        border: `1px solid ${tokens.border}`, borderLeft: `3px solid ${accent}`,
        borderRadius: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, lineHeight: 1.1 }}>
              {course.title}
            </div>
            <div style={{ fontSize: 12, color: tokens.textMuted, marginTop: 6,
              fontFamily: 'JetBrains Mono, monospace' }}>
              By {course.author} · {course.duration}
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.6, marginTop: 14, color: tokens.text, maxWidth: 640 }}>
              {course.description}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
            <a href={course.url} target="_blank" rel="noopener noreferrer"
              style={{ ...primaryBtn, background: accent, color: tokens.bg, textDecoration: 'none',
                whiteSpace: 'nowrap' }}>
              Open course <ExternalLink size={13} />
            </a>
            {course.githubUrl && (
              <a href={course.githubUrl} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 11, color: tokens.textMuted, fontFamily: 'JetBrains Mono, monospace',
                  display: 'flex', alignItems: 'center', gap: 5, textDecoration: 'none' }}>
                <Github size={11} /> Markdown on GitHub
              </a>
            )}
          </div>
        </div>

        {/* Progress block */}
        <div style={{ marginTop: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <div style={{ display: 'flex', gap: 18, alignItems: 'baseline' }}>
              <div>
                <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, lineHeight: 1, color: accent }}>
                  {pct}%
                </div>
                <div style={{ fontSize: 10, color: tokens.textMuted, marginTop: 4,
                  fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Complete
                </div>
              </div>
              <div style={{ borderLeft: `1px solid ${tokens.border}`, paddingLeft: 18 }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: tokens.text }}>
                  {completedWeeks}/{totalWeeks} weeks · {inProgressWeeks} in progress
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                  color: tokens.textMuted, marginTop: 2 }}>
                  {completedSubtopics}/{totalSubtopics} subtopics checked
                </div>
              </div>
            </div>
          </div>
          <div style={{ height: 6, background: tokens.bgSoft, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: accent, transition: 'width 0.4s' }} />
          </div>
        </div>
      </div>

      {/* Weeks */}
      <div style={{ marginTop: 36 }}>
        <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.12em',
          textTransform: 'uppercase', marginBottom: 14, fontFamily: 'JetBrains Mono, monospace' }}>
          Schedule
        </div>
        {course.weeks.map(week => (
          <WeekCard
            key={week.num}
            week={week}
            userWeek={userCourse.weeks[week.num] || { status: 'not-started', topicsDone: [], notes: '' }}
            accent={accent}
            updateWeek={p => updateWeek(week.num, p)}
            toggleTopic={t => toggleTopic(week.num, t)}
            onOpenTopic={onOpenTopic}
          />
        ))}
      </div>
    </div>
  );
}

function WeekCard({ week, userWeek, accent, updateWeek, toggleTopic, onOpenTopic }) {
  const [expanded, setExpanded] = useState(userWeek.status === 'in-progress');

  const setStatus = (status) => {
    updateWeek({
      status,
      completedAt: status === 'completed' ? new Date().toISOString() : null,
    });
    if (status !== 'not-started') setExpanded(true);
  };

  const StatusIcon = userWeek.status === 'completed' ? Check :
                     userWeek.status === 'in-progress' ? CircleDot : Circle;
  const statusColor = userWeek.status === 'completed' ? tokens.success :
                      userWeek.status === 'in-progress' ? accent : tokens.textDim;
  const doneCount = (userWeek.topicsDone || []).length;
  const topicProgress = week.topics.length ? (doneCount / week.topics.length) * 100 : 0;

  return (
    <div style={{ marginBottom: 12, background: tokens.card,
      border: `1px solid ${userWeek.status === 'in-progress' ? accent + '40' : tokens.border}`,
      borderRadius: 10, overflow: 'hidden', transition: 'border-color 0.15s' }}>

      <button onClick={() => setExpanded(!expanded)}
        style={{ width: '100%', padding: '18px 22px', cursor: 'pointer',
          background: 'transparent', border: 'none', color: tokens.text, textAlign: 'left',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
          fontFamily: 'inherit' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 0 }}>
          <div style={{ width: 42, height: 42, borderRadius: 8,
            background: userWeek.status === 'completed' ? accent + '20' : tokens.bgSoft,
            border: `1px solid ${userWeek.status === 'completed' ? accent + '60' : tokens.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
            color: userWeek.status === 'completed' ? accent : tokens.textMuted }}>
            W{String(week.num).padStart(2, '0')}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 21, lineHeight: 1.2 }}>
              {week.title}
            </div>
            <div style={{ fontSize: 11, color: tokens.textMuted, marginTop: 3,
              fontFamily: 'JetBrains Mono, monospace' }}>
              {doneCount}/{week.topics.length} topics · {userWeek.status === 'completed' ? 'completed' :
                userWeek.status === 'in-progress' ? 'in progress' : 'not started'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
          <StatusIcon size={18} style={{ color: statusColor }} />
          <ChevronRight size={14} style={{ color: tokens.textDim,
            transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s' }} />
        </div>
      </button>

      {/* Mini progress bar inside header */}
      {topicProgress > 0 && (
        <div style={{ height: 2, background: tokens.bgSoft, margin: '0 22px' }}>
          <div style={{ height: '100%', width: `${topicProgress}%`, background: accent,
            transition: 'width 0.3s' }} />
        </div>
      )}

      {expanded && (
        <div style={{ padding: '20px 22px 24px', borderTop: `1px solid ${tokens.border}` }}>
          {/* Status pills */}
          <div>
            <Label>Status</Label>
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              {[
                { id: 'not-started', label: 'Not started' },
                { id: 'in-progress', label: 'In progress' },
                { id: 'completed', label: 'Completed' },
              ].map(s => (
                <button key={s.id} onClick={() => setStatus(s.id)}
                  style={{
                    padding: '6px 12px',
                    background: userWeek.status === s.id ? accent + '20' : 'transparent',
                    border: `1px solid ${userWeek.status === s.id ? accent : tokens.border}`,
                    color: userWeek.status === s.id ? accent : tokens.textMuted,
                    borderRadius: 999, cursor: 'pointer', fontSize: 11,
                    fontFamily: 'Geist, sans-serif',
                  }}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Topics checklist */}
          <div style={{ marginTop: 20 }}>
            <Label>Topics</Label>
            <div style={{ marginTop: 8 }}>
              {week.topics.map((topic, i) => {
                const done = (userWeek.topicsDone || []).includes(topic);
                return (
                  <button key={i} onClick={() => toggleTopic(topic)}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%',
                      padding: '8px 0', background: 'transparent', border: 'none',
                      cursor: 'pointer', color: tokens.text, textAlign: 'left',
                      fontFamily: 'inherit',
                    }}>
                    <div style={{ marginTop: 2, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {done ? (
                        <Check size={14} style={{ color: accent }} />
                      ) : (
                        <Circle size={14} style={{ color: tokens.textDim }} />
                      )}
                    </div>
                    <span style={{
                      fontSize: 13.5,
                      color: done ? tokens.textMuted : tokens.text,
                      textDecoration: done ? 'line-through' : 'none',
                      opacity: done ? 0.65 : 1,
                      lineHeight: 1.45,
                    }}>
                      {topic}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pairs with topics */}
          {week.mapsTo && week.mapsTo.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <Label>Pairs with</Label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                {week.mapsTo.map(id => {
                  const t = findTopicMeta(id);
                  if (!t) return null;
                  return (
                    <button key={id} onClick={() => onOpenTopic && onOpenTopic(id)}
                      style={{
                        padding: '5px 12px', background: tokens.bgSoft,
                        border: `1px solid ${tokens.border}`, borderRadius: 999,
                        color: tokens.text, cursor: 'pointer', fontSize: 11,
                        fontFamily: 'Geist, sans-serif',
                        display: 'flex', alignItems: 'center', gap: 5,
                      }}>
                      {t.name} <ArrowUpRight size={10} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Notes */}
          <div style={{ marginTop: 20 }}>
            <Label>Notes for this week</Label>
            <textarea
              value={userWeek.notes || ''}
              onChange={e => updateWeek({ notes: e.target.value })}
              placeholder="Key takeaways, questions, things to revisit..."
              style={{ width: '100%', minHeight: 80, marginTop: 8, padding: 12,
                background: tokens.bgSoft, border: `1px solid ${tokens.border}`,
                borderRadius: 6, color: tokens.text, fontFamily: 'Geist, sans-serif',
                fontSize: 13, lineHeight: 1.5, resize: 'vertical', outline: 'none' }}
            />
          </div>

          {userWeek.completedAt && (
            <div style={{ marginTop: 14, fontSize: 10, color: tokens.textDim,
              fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.08em' }}>
              Completed {new Date(userWeek.completedAt).toLocaleDateString()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// =============== AI MENTOR ===============

function Mentor({ state, setState }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [state.mentorChat, loading]);

  const buildSystemPrompt = () => {
    const stats = computeStats(state);
    const nextT = nextSuggestedTopic(state);
    const recentProjects = state.projects.slice(-3).map(p => `${p.name} (${p.status})`).join(', ');
    return `You are the user's AI Mentor inside a personal learning operating system for AI and Web3.

User context:
- Level: ${stats.level}
- ${stats.completed}/${stats.total} topics completed
- AI path: ${stats.aiPct}%, Web3 path: ${stats.w3Pct}%
- Total hours studied: ${formatHours(stats.totalHours)}
- Current streak: ${state.streak.current} days
- Next suggested topic: ${nextT ? nextT.name : 'all completed'}
- Recent projects: ${recentProjects || 'none yet'}

Your job:
- Explain concepts clearly with concrete examples
- Build quizzes and flashcards on request
- Recommend the next thing to study based on their progress
- Review code and project ideas critically but supportively
- Push for shipping over consuming

Keep responses concise. Default to plain prose unless code or lists genuinely help. Match the user's level — they're not a beginner at everything; consult their progress.`;
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input.trim(), ts: Date.now() };
    const newChat = [...state.mentorChat, userMsg];
    setState(s => ({ ...s, mentorChat: newChat }));
    setInput('');
    setLoading(true);

    try {
      const messages = newChat.slice(-20).map(m => ({ role: m.role, content: m.content }));
      const response = await fetch('/api/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: buildSystemPrompt(),
          messages,
        }),
      });
      const data = await response.json();
      const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
      const assistantMsg = { role: 'assistant', content: text || 'No response.', ts: Date.now() };
      setState(s => ({ ...s, mentorChat: [...s.mentorChat, assistantMsg] }));
    } catch (e) {
      setState(s => ({
        ...s,
        mentorChat: [...s.mentorChat, { role: 'assistant', content: `Error: ${e.message}`, ts: Date.now() }]
      }));
    }
    setLoading(false);
  };

  const QUICK_PROMPTS = [
    'What should I learn next, and why?',
    'Quiz me on my last completed topic.',
    'Give me a project idea matching my current level.',
    'Generate 5 flashcards on a topic I just learned.',
  ];

  return (
    <div style={{ padding: '40px 56px 0', maxWidth: 900, display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header
        eyebrow="Mentor"
        title="Ask Claude"
        subtitle="Concepts. Quizzes. Code review. Knows your full learning history."
      />

      <div ref={scrollRef} style={{ flex: 1, marginTop: 28, overflowY: 'auto',
        paddingBottom: 20, paddingRight: 8 }}>
        {state.mentorChat.length === 0 && (
          <div>
            <div style={{ color: tokens.textDim, fontFamily: 'Instrument Serif, serif',
              fontSize: 22, fontStyle: 'italic', marginBottom: 24 }}>
              No conversation yet. Try one of these:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {QUICK_PROMPTS.map((p, i) => (
                <button key={i} onClick={() => setInput(p)}
                  style={{ textAlign: 'left', padding: '14px 16px',
                    background: tokens.card, border: `1px solid ${tokens.border}`,
                    borderRadius: 8, color: tokens.text, fontSize: 13,
                    fontFamily: 'Geist, sans-serif', cursor: 'pointer', lineHeight: 1.5 }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {state.mentorChat.map((m, i) => (
          <div key={i} style={{ marginBottom: 24, display: 'flex',
            justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{
              maxWidth: '85%',
              padding: '14px 18px',
              background: m.role === 'user' ? tokens.cardHover : tokens.card,
              border: `1px solid ${tokens.border}`,
              borderRadius: 12,
              fontSize: 14, lineHeight: 1.6, fontFamily: 'Geist, sans-serif',
              whiteSpace: 'pre-wrap', color: tokens.text,
            }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: tokens.textMuted, fontSize: 13 }}>
            <Loader2 size={14} className="animate-spin" /> Thinking...
          </div>
        )}
      </div>

      <div style={{ position: 'sticky', bottom: 0, background: tokens.bg, paddingBottom: 28, paddingTop: 12 }}>
        <div style={{ display: 'flex', gap: 10, background: tokens.card,
          border: `1px solid ${tokens.border}`, borderRadius: 12, padding: '12px 14px' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
            }}
            placeholder="Ask anything about your learning..."
            style={{ flex: 1, background: 'transparent', border: 'none',
              color: tokens.text, fontFamily: 'Geist, sans-serif', fontSize: 14,
              outline: 'none', resize: 'none', minHeight: 22, maxHeight: 200,
              lineHeight: 1.5 }}
            rows={1}
          />
          <button onClick={sendMessage} disabled={loading || !input.trim()}
            style={{
              padding: '8px 12px', background: tokens.ai, color: tokens.bg,
              border: 'none', borderRadius: 8, cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
              fontSize: 13, fontFamily: 'Geist, sans-serif', display: 'flex',
              alignItems: 'center', gap: 6, opacity: loading || !input.trim() ? 0.4 : 1,
              alignSelf: 'flex-end',
            }}>
            <Send size={13} />
          </button>
        </div>
        {state.mentorChat.length > 0 && (
          <button onClick={() => {
            if (window.confirm('Clear conversation?')) setState(s => ({ ...s, mentorChat: [] }));
          }} style={{ background: 'transparent', border: 'none', color: tokens.textDim,
            fontSize: 11, cursor: 'pointer', marginTop: 10 }}>
            Clear conversation
          </button>
        )}
      </div>
    </div>
  );
}

// =============== PROGRESS ===============

function Progress({ state, stats }) {
  const last30 = useMemo(() => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      const entry = state.dailyLog.find(e => e.date === d);
      days.push({ date: d, hours: entry?.hours || 0, day: new Date(d).getDate() });
    }
    return days;
  }, [state.dailyLog]);

  const maxHours = Math.max(...last30.map(d => d.hours), 4);
  const totalLast30 = last30.reduce((s, d) => s + d.hours, 0);
  const activeDays = last30.filter(d => d.hours > 0).length;

  return (
    <div style={{ padding: '40px 56px 80px', maxWidth: 1280 }}>
      <Header
        eyebrow="Analytics"
        title="Progress"
        subtitle="The work, by the numbers."
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 36 }}>
        <StatCard label="30-Day Hours" value={formatHours(totalLast30)} unit="h"
          icon={Clock} accent={tokens.ai} sub={`${activeDays} active days`} />
        <StatCard label="Avg per active day" value={activeDays ? formatHours(totalLast30 / activeDays) : 0}
          unit="h" icon={Target} sub="When you show up" />
        <StatCard label="Longest streak" value={state.streak.longest || 0} unit="d"
          icon={Trophy} accent={tokens.web3} />
        <StatCard label="Projects shipped" value={state.projects.filter(p => p.status === 'shipped').length}
          unit="" icon={Award} sub={`${state.projects.length} total`} />
      </div>

      {/* 30-day chart */}
      <Card style={{ padding: 32, marginTop: 28 }}>
        <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em',
          textTransform: 'uppercase', marginBottom: 24 }}>Last 30 days</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 180 }}>
          {last30.map((d, i) => {
            const h = (d.hours / maxHours) * 100;
            return (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 4, position: 'relative', height: '100%' }}>
                <div style={{ flex: 1, width: '100%', display: 'flex',
                  alignItems: 'flex-end', justifyContent: 'center' }}>
                  <div style={{
                    width: '70%',
                    height: `${h}%`,
                    background: d.hours > 0 ? tokens.ai : tokens.border,
                    borderRadius: '2px 2px 0 0',
                    transition: 'height 0.3s ease',
                    minHeight: d.hours > 0 ? 4 : 2,
                  }} title={`${d.date}: ${d.hours}h`} />
                </div>
                {i % 5 === 0 && (
                  <div style={{ fontSize: 9, color: tokens.textDim,
                    fontFamily: 'JetBrains Mono, monospace' }}>{d.day}</div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Topic breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 28 }}>
        {Object.entries(PATHS).map(([pathId, path]) => (
          <Card key={pathId} style={{ padding: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <path.icon size={16} style={{ color: path.accent }} />
              <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 24 }}>{path.label} Path</div>
            </div>
            {path.categories.map(cat => {
              const done = cat.topics.filter(t => state.topics[t.id]?.status === 'completed').length;
              const total = cat.topics.length;
              const pct = (done / total) * 100;
              return (
                <div key={cat.id} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between',
                    fontSize: 12, marginBottom: 6 }}>
                    <span style={{ color: tokens.text }}>{cat.label}</span>
                    <span style={{ color: tokens.textMuted,
                      fontFamily: 'JetBrains Mono, monospace' }}>{done}/{total}</span>
                  </div>
                  <div style={{ height: 4, background: tokens.bgSoft, borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: path.accent }} />
                  </div>
                </div>
              );
            })}
          </Card>
        ))}
      </div>
    </div>
  );
}

// =============== SHARED PRIMITIVES ===============

function Header({ eyebrow, title, subtitle }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: tokens.textMuted, letterSpacing: '0.1em',
        textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
        {eyebrow}
      </div>
      <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 56,
        lineHeight: 1, letterSpacing: '-0.015em', marginTop: 14, color: tokens.text }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic',
          fontSize: 19, color: tokens.textMuted, marginTop: 14, maxWidth: 540, lineHeight: 1.4 }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

function Card({ children, style }) {
  return (
    <div style={{
      background: tokens.card,
      border: `1px solid ${tokens.border}`,
      borderRadius: 12,
      ...style,
    }}>
      {children}
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{ fontSize: 10, color: tokens.textMuted, letterSpacing: '0.1em',
      textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>
      {children}
    </div>
  );
}

// =============== STYLE OBJECTS ===============

const rootStyle = {
  display: 'flex', minHeight: '100vh',
  background: tokens.bg, color: tokens.text,
  fontFamily: 'Geist, system-ui, sans-serif',
};

const sidebarStyle = {
  width: 240, background: tokens.bgSoft,
  borderRight: `1px solid ${tokens.border}`,
  display: 'flex', flexDirection: 'column',
  position: 'sticky', top: 0, height: '100vh',
};

const mainStyle = { flex: 1, overflow: 'auto', minWidth: 0 };

const primaryBtn = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '10px 18px', background: tokens.text, color: tokens.bg,
  border: 'none', borderRadius: 8, cursor: 'pointer',
  fontSize: 13, fontWeight: 500, fontFamily: 'Geist, sans-serif',
};

const ghostBtn = {
  display: 'inline-flex', alignItems: 'center', gap: 6,
  padding: '10px 18px', background: 'transparent',
  border: `1px solid ${tokens.border}`, color: tokens.text,
  borderRadius: 8, cursor: 'pointer', fontSize: 13,
  fontFamily: 'Geist, sans-serif',
};

const chipBtn = {
  padding: '6px 12px', background: 'transparent',
  border: `1px solid ${tokens.border}`, borderRadius: 999,
  cursor: 'pointer', fontSize: 11, fontFamily: 'JetBrains Mono, monospace',
};

const iconBtn = {
  background: 'transparent', border: `1px solid ${tokens.border}`,
  color: tokens.text, padding: 8, borderRadius: 6, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const iconBtnSm = {
  background: 'transparent', border: `1px solid ${tokens.border}`,
  color: tokens.textMuted, padding: 5, borderRadius: 5, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
};

const drawerInput = {
  width: '100%', marginTop: 8, padding: '10px 14px',
  background: tokens.card, border: `1px solid ${tokens.border}`,
  borderRadius: 6, color: tokens.text, fontFamily: 'Geist, sans-serif',
  fontSize: 13, outline: 'none',
};

const globalCss = `
  body { margin: 0; }
  * { box-sizing: border-box; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${tokens.border}; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: ${tokens.borderStrong}; }
  input::placeholder, textarea::placeholder { color: ${tokens.textDim}; }
  .animate-spin { animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (max-width: 800px) {
    aside { display: none; }
  }
`;
