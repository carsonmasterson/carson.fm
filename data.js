// ===== Pulse — Mock Data Layer =====
// Simulates nightly batch intelligence, CRM data, assets, and feedback

const PULSE = {};

// ---------- Today's date context ----------
PULSE.today = new Date();
PULSE.dateStr = PULSE.today.toLocaleDateString('en-US', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

// ---------- Intelligence Feed ----------
PULSE.intelligence = {
  news: [
    {
      id: 'n1',
      source: 'Financial Times',
      time: 'Yesterday, 6:42 PM',
      headline: 'EU Passes Digital Operational Resilience Act (DORA) Enforcement Update',
      summary: 'New enforcement guidelines require financial institutions to demonstrate ICT risk management capabilities by Q3 2026. Third-party provider oversight rules tightened.',
      impact: 'Direct relevance to our infrastructure resilience narrative. Updated Slide 7 in the Enterprise Platform deck with DORA compliance positioning.',
      category: 'regulation'
    },
    {
      id: 'n2',
      source: 'Bloomberg',
      time: 'Yesterday, 4:15 PM',
      headline: 'JP Morgan Announces $3.2B AI Infrastructure Investment',
      summary: 'JP Morgan Chase commits to building proprietary AI infrastructure, citing concerns over cloud vendor lock-in and data sovereignty in financial services.',
      impact: 'Reinforces our hybrid deployment story. Added competitive positioning note to Account Brief for banking prospects.',
      category: 'market'
    },
    {
      id: 'n3',
      source: 'Reuters',
      time: 'Yesterday, 2:30 PM',
      headline: 'Cloud Spending Growth Decelerates as Enterprises Focus on Optimization',
      summary: 'Enterprise cloud spending growth slowed to 18% YoY in Q4, down from 24%. CIOs report shifting budgets from migration to optimization and AI enablement.',
      impact: 'Adjusted ROI messaging in cost optimization slides. Emphasizing value realization over migration in all decks.',
      category: 'market'
    },
    {
      id: 'n4',
      source: 'TechCrunch',
      time: 'Yesterday, 11:00 AM',
      headline: 'Anthropic Releases Enterprise API Governance Framework',
      summary: 'New framework provides granular controls for enterprise AI deployments including audit trails, policy enforcement, and usage analytics.',
      impact: 'Relevant to middleware integration narrative. Flagged to product team for potential partnership positioning.',
      category: 'technology'
    },
    {
      id: 'n5',
      source: 'Wall Street Journal',
      time: '2 days ago',
      headline: 'Fortune 500 CIOs Rank AI Integration as Top Priority for 2026',
      summary: '78% of Fortune 500 CIOs identified AI integration into existing workflows as their primary technology initiative, surpassing cybersecurity for the first time.',
      impact: 'Validates our AI-first positioning. Reinforced in executive summary slides across all vertical decks.',
      category: 'market'
    }
  ],
  influencers: [
    {
      id: 'i1',
      name: 'Satya Nadella',
      platform: 'LinkedIn',
      time: 'Yesterday',
      topic: 'Posted about the importance of "AI-native infrastructure" vs. retrofitting legacy systems',
      relevance: 'Aligns with our modernization narrative — referenced in competitive positioning slides'
    },
    {
      id: 'i2',
      name: 'Clara Shih',
      platform: 'LinkedIn',
      time: 'Yesterday',
      topic: 'Shared insights on enterprise AI adoption barriers — data quality cited as #1 challenge',
      relevance: 'Supports our data readiness assessment offering — added talking point to discovery deck'
    },
    {
      id: 'i3',
      name: 'Benedict Evans',
      platform: 'Blog',
      time: '2 days ago',
      topic: 'Annual presentation: "AI in 2026" — highlights middleware as the next big battleground',
      relevance: 'Directly supports our middleware positioning — excerpts added to thought leadership deck'
    },
    {
      id: 'i4',
      name: 'Cassie Kozyrkov',
      platform: 'LinkedIn',
      time: '2 days ago',
      topic: 'Thread on decision intelligence: why most enterprises fail at AI because they skip decision design',
      relevance: 'Reinforces our consultative approach — integrated into workshop prep materials'
    }
  ]
};

// ---------- Narrative Updates (overnight batch) ----------
PULSE.narrativeChanges = [
  {
    type: 'update',
    text: 'Slide 7 (Compliance & Resilience): Updated with DORA enforcement timeline and our compliance mapping.',
    source: 'Triggered by: EU DORA enforcement news',
    asset: 'Enterprise Platform Deck'
  },
  {
    type: 'update',
    text: 'Executive Summary: Revised cloud spending data to reflect Q4 deceleration. ROI projections updated.',
    source: 'Triggered by: Cloud spending growth data (Reuters)',
    asset: 'Enterprise Platform Deck'
  },
  {
    type: 'new',
    text: 'New competitive positioning note added: JP Morgan proprietary AI build vs. our hybrid approach.',
    source: 'Triggered by: JP Morgan AI investment announcement',
    asset: 'Banking Vertical Brief'
  },
  {
    type: 'update',
    text: 'Discovery deck talking points updated with data readiness assessment framing.',
    source: 'Triggered by: Clara Shih LinkedIn post on data quality',
    asset: 'Discovery Workshop Deck'
  },
  {
    type: 'flag',
    text: 'Middleware integration section flagged for review — 4 client objections noted this week.',
    source: 'Triggered by: Aggregated seller feedback',
    asset: 'Enterprise Platform Deck'
  }
];

// ---------- Meetings (today) ----------
PULSE.meetings = [
  {
    id: 'm1',
    time: '10:00',
    period: 'AM',
    title: 'Quarterly Business Review',
    account: 'LinkedIn',
    accountId: 'a1',
    prep: 'Based on LinkedIn\'s recent earnings and their focus on AI-powered talent solutions, we recommend leading with our enterprise integration narrative. Their CTO expressed interest in middleware capabilities during the last call.',
    tags: ['QBR', 'Expansion'],
    questions: [
      'How has your team\'s experience been with the current middleware integration?',
      'Given the new DORA requirements, have you reassessed your resilience architecture?',
      'What\'s your timeline for the AI talent platform rollout?'
    ]
  },
  {
    id: 'm2',
    time: '1:30',
    period: 'PM',
    title: 'Technical Deep Dive',
    account: 'Goldman Sachs',
    accountId: 'a2',
    prep: 'Goldman\'s architecture team wants to evaluate our hybrid deployment model. Given JP Morgan\'s recent announcement about proprietary AI infrastructure, expect questions about data sovereignty and vendor independence.',
    tags: ['Technical', 'New Opp'],
    questions: [
      'What\'s your current approach to AI model governance and audit trails?',
      'How are you thinking about the build vs. buy decision for AI infrastructure?',
      'Where does data sovereignty rank in your evaluation criteria?'
    ]
  },
  {
    id: 'm3',
    time: '4:00',
    period: 'PM',
    title: 'Executive Briefing',
    account: 'Pfizer',
    accountId: 'a3',
    prep: 'Pfizer\'s VP of Digital wants to discuss AI governance in regulated environments. Lead with our compliance framework and the new DORA positioning — it translates well to FDA/GxP contexts.',
    tags: ['Executive', 'Healthcare'],
    questions: [
      'How are you currently managing AI model validation in GxP environments?',
      'What would a phased rollout look like for your R&D workflows?',
      'Who else in the organization needs to be part of this conversation?'
    ]
  }
];

// ---------- Sales Assets ----------
PULSE.assets = [
  {
    id: 'asset1',
    name: 'Enterprise Platform Deck',
    type: 'Sales Narrative',
    version: 'v14.2',
    lastUpdated: 'Today, 2:00 AM',
    changesCount: 3,
    gradient: 'linear-gradient(135deg, #4f6ef7 0%, #764ba2 100%)',
    slides: 42,
    history: [
      { version: 'v14.2', desc: 'Updated DORA compliance slide, revised cloud spending data, flagged middleware section', date: 'Today, 2:00 AM', auto: true },
      { version: 'v14.1', desc: 'Added AI governance framework positioning', date: 'Jan 27, 2:00 AM', auto: true },
      { version: 'v14.0', desc: 'Quarterly refresh — new ROI data, updated competitive landscape', date: 'Jan 20, 2:00 AM', auto: false },
      { version: 'v13.8', desc: 'Incorporated seller feedback on security architecture section', date: 'Jan 15, 2:00 AM', auto: true }
    ]
  },
  {
    id: 'asset2',
    name: 'Banking Vertical Brief',
    type: 'Industry Brief',
    version: 'v8.1',
    lastUpdated: 'Today, 2:00 AM',
    changesCount: 1,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    slides: 28,
    history: [
      { version: 'v8.1', desc: 'Added JP Morgan competitive positioning note', date: 'Today, 2:00 AM', auto: true },
      { version: 'v8.0', desc: 'Full refresh with Q4 banking industry data', date: 'Jan 22, 2:00 AM', auto: false },
      { version: 'v7.6', desc: 'Updated regulatory timeline for Basel III.1', date: 'Jan 18, 2:00 AM', auto: true }
    ]
  },
  {
    id: 'asset3',
    name: 'Discovery Workshop Deck',
    type: 'Workshop Materials',
    version: 'v6.3',
    lastUpdated: 'Today, 2:00 AM',
    changesCount: 1,
    gradient: 'linear-gradient(135deg, #22c55e 0%, #06b6d4 100%)',
    slides: 18,
    history: [
      { version: 'v6.3', desc: 'Updated talking points with data readiness framing', date: 'Today, 2:00 AM', auto: true },
      { version: 'v6.2', desc: 'Added interactive assessment template', date: 'Jan 25, 2:00 AM', auto: false }
    ]
  },
  {
    id: 'asset4',
    name: 'Architecture Reference Guide',
    type: 'Technical Document',
    version: 'v11.0',
    lastUpdated: 'Jan 26, 2:00 AM',
    changesCount: 0,
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    slides: 36,
    history: [
      { version: 'v11.0', desc: 'Major update: hybrid deployment architecture diagrams refreshed', date: 'Jan 26, 2:00 AM', auto: false },
      { version: 'v10.4', desc: 'Updated API integration patterns', date: 'Jan 19, 2:00 AM', auto: true }
    ]
  },
  {
    id: 'asset5',
    name: 'Healthcare & Life Sciences Brief',
    type: 'Industry Brief',
    version: 'v5.7',
    lastUpdated: 'Jan 27, 2:00 AM',
    changesCount: 0,
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    slides: 24,
    history: [
      { version: 'v5.7', desc: 'Added FDA AI guidance references', date: 'Jan 27, 2:00 AM', auto: true },
      { version: 'v5.6', desc: 'Updated GxP compliance section', date: 'Jan 24, 2:00 AM', auto: false }
    ]
  },
  {
    id: 'asset6',
    name: 'ROI & TCO Calculator',
    type: 'Tool / Spreadsheet',
    version: 'v3.4',
    lastUpdated: 'Jan 25, 2:00 AM',
    changesCount: 0,
    gradient: 'linear-gradient(135deg, #f97316 0%, #eab308 100%)',
    slides: null,
    history: [
      { version: 'v3.4', desc: 'Updated cloud cost benchmarks with Q4 data', date: 'Jan 25, 2:00 AM', auto: true },
      { version: 'v3.3', desc: 'Added multi-cloud comparison model', date: 'Jan 17, 2:00 AM', auto: false }
    ]
  }
];

// ---------- Accounts ----------
PULSE.accounts = [
  {
    id: 'a1',
    name: 'LinkedIn',
    industry: 'Technology / Social',
    logo: 'Li',
    stage: 'Expansion',
    nextMeeting: 'Today, 10:00 AM',
    dealSize: '$2.4M',
    health: 'strong',
    contacts: 4,
    notes: 'Strong engagement from CTO office. Interest in middleware capabilities. Current customer expanding into AI platform tier.',
    architecture: 'Hybrid cloud (Azure primary, some GCP). Microservices-based. Heavy Kafka usage. Custom ML pipeline.',
    recentActivity: [
      'Jan 24 — CTO requested middleware integration deep dive',
      'Jan 20 — Sent updated Architecture Reference Guide v11.0',
      'Jan 15 — Quarterly check-in with VP Engineering (positive sentiment)'
    ]
  },
  {
    id: 'a2',
    name: 'Goldman Sachs',
    industry: 'Financial Services',
    logo: 'GS',
    stage: 'Evaluation',
    nextMeeting: 'Today, 1:30 PM',
    dealSize: '$5.1M',
    health: 'neutral',
    contacts: 6,
    notes: 'Architecture team evaluating hybrid deployment. Data sovereignty is key concern. Competitor (Palantir) also in evaluation.',
    architecture: 'On-prem heavy with strategic AWS migration. Legacy Java monolith being decomposed. Strict data residency requirements.',
    recentActivity: [
      'Jan 26 — Received RFI for security and compliance',
      'Jan 22 — Initial demo to architecture review board',
      'Jan 18 — Intro call with CISO office'
    ]
  },
  {
    id: 'a3',
    name: 'Pfizer',
    industry: 'Healthcare / Pharma',
    logo: 'Pf',
    stage: 'Discovery',
    nextMeeting: 'Today, 4:00 PM',
    dealSize: '$1.8M',
    health: 'strong',
    contacts: 3,
    notes: 'VP Digital interested in AI governance for regulated environments. R&D workflow automation is the entry point.',
    architecture: 'Multi-cloud (AWS + Azure). GxP-validated environments. Snowflake data platform. SAS legacy analytics.',
    recentActivity: [
      'Jan 25 — VP Digital downloaded Healthcare Brief from portal',
      'Jan 22 — Introduction via partner referral (Deloitte)',
      'Jan 20 — Initial outreach from our SDR team'
    ]
  },
  {
    id: 'a4',
    name: 'Stripe',
    industry: 'Fintech',
    logo: 'St',
    stage: 'Negotiation',
    nextMeeting: 'Jan 30, 11:00 AM',
    dealSize: '$3.6M',
    health: 'strong',
    contacts: 5,
    notes: 'Close to signing. Legal review in progress. Champion is VP of Platform Engineering.',
    architecture: 'AWS-native. Ruby + Go services. Custom infrastructure tooling. Strong API-first culture.',
    recentActivity: [
      'Jan 27 — Legal redline returned (minor items)',
      'Jan 24 — Final technical validation completed',
      'Jan 20 — Pricing approved by VP'
    ]
  },
  {
    id: 'a5',
    name: 'BMW Group',
    industry: 'Automotive / Manufacturing',
    logo: 'BM',
    stage: 'Prospecting',
    nextMeeting: 'Feb 3, 2:00 PM',
    dealSize: 'TBD',
    health: 'neutral',
    contacts: 2,
    notes: 'Inbound from Connected Car division. Interested in real-time data processing for IoT telemetry.',
    architecture: 'Azure-primary. SAP backbone. Edge computing at manufacturing plants. MQTT/Kafka for IoT.',
    recentActivity: [
      'Jan 26 — Inbound demo request from website',
      'Jan 27 — SDR qualification call completed'
    ]
  }
];

// ---------- Seller Feedback (aggregated) ----------
PULSE.feedback = {
  sellers: [
    { id: 's1', name: 'Carson M.', region: 'East Coast', presentations: 5 },
    { id: 's2', name: 'Jordan K.', region: 'West Coast', presentations: 5 },
    { id: 's3', name: 'Alex T.', region: 'Central', presentations: 4 },
    { id: 's4', name: 'Morgan R.', region: 'EMEA', presentations: 3 },
    { id: 's5', name: 'Riley S.', region: 'APAC', presentations: 3 }
  ],
  patterns: [
    {
      id: 'p1',
      title: 'Middleware Integration Gap',
      description: 'Clients report confusion about how our middleware layer connects to existing enterprise service buses. The architecture diagram on Slide 14 lacks detail on legacy system connectors.',
      severity: 'high',
      occurrences: 4,
      totalPresentations: 20,
      reporters: [
        { seller: 'Carson M.', region: 'East', count: 1, detail: '1 of 5 clients flagged this' },
        { seller: 'Jordan K.', region: 'West', count: 3, detail: '3 of 5 clients flagged this' }
      ],
      asset: 'Enterprise Platform Deck',
      slide: 'Slide 14 — Integration Architecture',
      status: 'flagged',
      action: 'Flagged to Product Team — awaiting updated architecture documentation'
    },
    {
      id: 'p2',
      title: 'ROI Projections Questioned',
      description: 'Multiple clients in financial services felt the ROI projections were too aggressive. Asked for more conservative scenarios and peer benchmarks.',
      severity: 'medium',
      occurrences: 3,
      totalPresentations: 20,
      reporters: [
        { seller: 'Alex T.', region: 'Central', count: 2, detail: '2 of 4 clients questioned this' },
        { seller: 'Morgan R.', region: 'EMEA', count: 1, detail: '1 of 3 clients questioned this' }
      ],
      asset: 'Enterprise Platform Deck',
      slide: 'Slide 22 — ROI & Business Case',
      status: 'in-review',
      action: 'Finance team reviewing projections — conservative model being added'
    },
    {
      id: 'p3',
      title: 'Healthcare Compliance Resonates Well',
      description: 'Healthcare clients responded very positively to the GxP compliance framework and FDA AI guidance references. Multiple requests for deeper technical sessions.',
      severity: 'positive',
      occurrences: 5,
      totalPresentations: 7,
      reporters: [
        { seller: 'Carson M.', region: 'East', count: 3, detail: '3 of 5 clients loved this' },
        { seller: 'Riley S.', region: 'APAC', count: 2, detail: '2 of 3 clients loved this' }
      ],
      asset: 'Healthcare & Life Sciences Brief',
      slide: 'Slides 8-12 — Compliance Framework',
      status: 'positive',
      action: 'Expanding compliance section — adding interactive demo for next version'
    },
    {
      id: 'p4',
      title: 'Security Architecture Needs More Depth',
      description: 'Enterprise security teams want more detail on encryption at rest, key management, and zero-trust network architecture. Current content is high-level.',
      severity: 'medium',
      occurrences: 3,
      totalPresentations: 20,
      reporters: [
        { seller: 'Jordan K.', region: 'West', count: 1, detail: '1 of 5 clients asked' },
        { seller: 'Morgan R.', region: 'EMEA', count: 2, detail: '2 of 3 clients asked' }
      ],
      asset: 'Architecture Reference Guide',
      slide: 'Section 4 — Security Architecture',
      status: 'in-review',
      action: 'Security engineering drafting detailed architecture appendix'
    }
  ],
  recentEntries: [
    {
      seller: 'Carson M.',
      account: 'UnitedHealth Group',
      date: 'Jan 27',
      asset: 'Healthcare Brief',
      presented: true,
      reaction: 'positive',
      notes: 'VP loved the compliance framework. Asked for a technical deep dive next week. GxP section was the highlight.',
      followUp: 'Schedule technical session with their validation team'
    },
    {
      seller: 'Jordan K.',
      account: 'Salesforce',
      date: 'Jan 27',
      asset: 'Enterprise Platform Deck',
      presented: true,
      reaction: 'mixed',
      notes: 'Good reception overall but middleware integration section confused their architects. They couldn\'t see how it connects to their existing Heroku infrastructure.',
      followUp: 'Need updated integration diagram showing Heroku/MuleSoft connectors'
    },
    {
      seller: 'Alex T.',
      account: 'Caterpillar',
      date: 'Jan 26',
      asset: 'Enterprise Platform Deck',
      presented: true,
      reaction: 'mixed',
      notes: 'CFO pushed back on ROI numbers — felt 40% cost reduction was unrealistic for their environment. Asked for manufacturing-specific benchmarks.',
      followUp: 'Need industry-specific ROI model for manufacturing'
    },
    {
      seller: 'Morgan R.',
      account: 'HSBC',
      date: 'Jan 26',
      asset: 'Banking Vertical Brief',
      presented: true,
      reaction: 'positive',
      notes: 'Strong interest in data sovereignty positioning. DORA compliance slide was timely. CISO wants to evaluate our encryption approach in detail.',
      followUp: 'Send detailed security architecture doc. Schedule CISO 1:1.'
    },
    {
      seller: 'Riley S.',
      account: 'Toyota Motor',
      date: 'Jan 25',
      asset: 'Enterprise Platform Deck',
      presented: true,
      reaction: 'positive',
      notes: 'IoT data processing story landed well. Asked about edge computing capabilities.',
      followUp: 'Connect with our edge computing PM for follow-up demo'
    }
  ]
};

// ---------- Content Pipeline ----------
PULSE.pipeline = {
  flagged: [
    {
      id: 'f1',
      title: 'Middleware Integration Architecture',
      desc: 'Architecture diagram needs legacy connector details. 4 client objections this week.',
      asset: 'Enterprise Platform Deck, Slide 14',
      flaggedBy: 'Aggregated Feedback (Carson M., Jordan K.)',
      date: 'Jan 28',
      priority: 'high'
    },
    {
      id: 'f2',
      title: 'ROI Model — Conservative Scenario',
      desc: 'Clients requesting more realistic projections. Need industry-specific benchmarks.',
      asset: 'Enterprise Platform Deck, Slide 22',
      flaggedBy: 'Aggregated Feedback (Alex T., Morgan R.)',
      date: 'Jan 27',
      priority: 'medium'
    },
    {
      id: 'f3',
      title: 'Security Architecture Deep Dive',
      desc: 'Encryption, key management, and zero-trust details needed for enterprise security teams.',
      asset: 'Architecture Reference Guide, Section 4',
      flaggedBy: 'Aggregated Feedback (Jordan K., Morgan R.)',
      date: 'Jan 27',
      priority: 'medium'
    }
  ],
  inProgress: [
    {
      id: 'ip1',
      title: 'Healthcare Compliance Section Expansion',
      desc: 'Expanding GxP framework with interactive demo. High positive feedback.',
      asset: 'Healthcare & Life Sciences Brief',
      owner: 'Product Team — Sarah L.',
      started: 'Jan 26',
      eta: 'Jan 31',
      progress: 60
    },
    {
      id: 'ip2',
      title: 'Q4 Cloud Cost Benchmark Refresh',
      desc: 'Updating all cost comparisons with latest Q4 market data.',
      asset: 'ROI & TCO Calculator',
      owner: 'Finance — David M.',
      started: 'Jan 24',
      eta: 'Jan 29',
      progress: 80
    }
  ],
  completed: [
    {
      id: 'c1',
      title: 'DORA Compliance Positioning',
      desc: 'Added enforcement timeline, compliance mapping, and regulatory context.',
      asset: 'Enterprise Platform Deck',
      completedBy: 'Auto-batch (Intelligence)',
      date: 'Jan 28'
    },
    {
      id: 'c2',
      title: 'JP Morgan Competitive Intelligence',
      desc: 'Added proprietary AI build analysis and hybrid positioning.',
      asset: 'Banking Vertical Brief',
      completedBy: 'Auto-batch (Intelligence)',
      date: 'Jan 28'
    },
    {
      id: 'c3',
      title: 'Hybrid Deployment Architecture Refresh',
      desc: 'Major overhaul of architecture diagrams for hybrid/multi-cloud scenarios.',
      asset: 'Architecture Reference Guide',
      completedBy: 'Product Team — James W.',
      date: 'Jan 26'
    },
    {
      id: 'c4',
      title: 'Basel III.1 Regulatory Update',
      desc: 'Updated timeline and impact analysis for banking clients.',
      asset: 'Banking Vertical Brief',
      completedBy: 'Auto-batch (Intelligence)',
      date: 'Jan 18'
    }
  ]
};

// ---------- Stats ----------
PULSE.stats = {
  assetsUpdated: 3,
  totalAssets: 6,
  activePatternsDetected: 4,
  meetingsToday: 3,
  intelligenceItems: 9,
  sellerNodes: 5,
  totalPresentations: 20,
  avgSentiment: 72
};
