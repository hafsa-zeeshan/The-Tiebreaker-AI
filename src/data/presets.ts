import { PresetScenario } from '../types';

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    title: "Job Offer A ($140k Remote) vs Job Offer B ($165k Hybrid)",
    category: "Career",
    iconName: "Briefcase",
    options: ["Offer A ($140k 100% Remote)", "Offer B ($165k Hybrid 3 days office)"],
    context: "I value my free time and hate long commutes, but $25,000 more base salary could accelerate my house savings.",
    customCriteria: ["Base Compensation", "Commute & Stress", "Career Growth & Mentorship", "Schedule Autonomy"]
  },
  {
    title: "Buying a New Electric Vehicle vs Keeping My 2018 Gas Sedan",
    category: "Finance & Lifestyle",
    iconName: "Car",
    options: ["Buy New EV ($42,000)", "Keep 2018 Gas Sedan (Paid off)"],
    context: "My sedan is reliable with 85k miles. Gas and maintenance cost ~$220/mo. EV has $7,500 tax credit and zero gas, but requires monthly payments.",
    customCriteria: ["Monthly Cash Flow", "Long-term Reliability", "Environmental Impact", "Driving Comfort & Tech"]
  },
  {
    title: "Relocating to Chicago vs Staying in Seattle",
    category: "Life & Housing",
    iconName: "MapPin",
    options: ["Relocate to Chicago", "Stay in Seattle"],
    context: "Chicago has lower cost of living and closer to family, but harsher winters. Seattle has my current friend group and tech network, but high housing costs.",
    customCriteria: ["Cost of Living & Housing", "Proximity to Family", "Friend Network & Community", "Climate & Quality of Life"]
  },
  {
    title: "Should I Launch My Startup Now or Stay at My Corporate Job?",
    category: "Entrepreneurship",
    iconName: "Rocket",
    options: ["Launch Startup Full-Time", "Stay at Corporate Job"],
    context: "I have 9 months of savings and a validated prototype with 40 waitlist users, but corporate job provides stability and full health benefits.",
    customCriteria: ["Financial Security", "Personal Fulfillment", "Upside & Equity", "Risk & Stress Level"]
  }
];

export const SAMPLE_PREBUILT_ANALYSIS = {
  id: "preset-job-offer",
  timestamp: Date.now(),
  title: "Job Offer A ($140k Remote) vs Job Offer B ($165k Hybrid)",
  userContext: "I value my free time and hate long commutes, but $25,000 more base salary could accelerate my house savings.",
  options: [
    {
      id: "opt-1",
      name: "Offer A ($140k Remote)",
      summary: "100% location freedom with zero commute time and high autonomy, at a lower salary.",
      pros: [
        { text: "Saves ~8-10 hours/week in transit and prep time", weight: 5, category: "Lifestyle" },
        { text: "Complete schedule autonomy and remote flexibility", weight: 5, category: "Autonomy" },
        { text: "Lower daily expense (no parking, transit, or eating out)", weight: 4, category: "Financial" },
        { text: "Less daily sensory stress and noise disruption", weight: 4, category: "Health" }
      ],
      // ... cons ...
      cons: [
        { text: "$25,000 lower base compensation per year", weight: -5, category: "Financial" },
        { text: "Fewer spontaneous social and executive networking interactions", weight: -3, category: "Career" },
        { text: "Potential blur between home and work boundaries", weight: -2, category: "Lifestyle" }
      ]
    },
    {
      id: "opt-2",
      name: "Offer B ($165k Hybrid)",
      summary: "Higher income package with 3 mandatory office days per week in downtown.",
      pros: [
        { text: "$25,000 higher annual earnings (~$1,400/mo net)", weight: 5, category: "Financial" },
        { text: "Accelerated savings target for house down payment", weight: 5, category: "Financial" },
        { text: "Direct face-time with leadership and fast-track visibility", weight: 4, category: "Career" },
        { text: "Structured work routine and physical workspace separation", weight: 3, category: "Lifestyle" }
      ],
      cons: [
        { text: "45-minute daily commute each way (4.5 hrs/week wasted)", weight: -4, category: "Lifestyle" },
        { text: "Gas, parking, and urban lunch expenses (~$350/mo)", weight: -3, category: "Financial" },
        { text: "Less flexibility for unexpected personal errands", weight: -3, category: "Autonomy" }
      ]
    }
  ],
  criteriaList: [
    { id: "c1", name: "Net Financial Growth", description: "Base compensation minus expenses & commute costs" },
    { id: "c2", name: "Time Freedom & Autonomy", description: "Hours saved from commuting & schedule flexibility" },
    { id: "c3", name: "Career Growth & Mentorship", description: "Promotion potential & executive visibility" },
    { id: "c4", name: "Daily Well-being & Stress", description: "Energy levels, health, and mental peace" }
  ],
  matrixRatings: [
    { optionId: "opt-1", criteriaId: "c1", score: 7, reason: "Solid salary, saves $350/mo on commuting costs" },
    { optionId: "opt-1", criteriaId: "c2", score: 10, reason: "100% remote autonomy, 0 minutes commute" },
    { optionId: "opt-1", criteriaId: "c3", score: 6, reason: "Good async work, but requires intentional networking" },
    { optionId: "opt-1", criteriaId: "c4", score: 9, reason: "Low stress, complete energy control" },

    { optionId: "opt-2", criteriaId: "c1", score: 9, reason: "Top tier salary accelerates savings goal" },
    { optionId: "opt-2", criteriaId: "c2", score: 5, reason: "3 mandatory days limits travel & flexibility" },
    { optionId: "opt-2", criteriaId: "c3", score: 9, reason: "In-person executive exposure accelerates advancement" },
    { optionId: "opt-2", criteriaId: "c4", score: 6, reason: "Commuting fatigue and office noise drain energy" }
  ],
  swotAnalysis: [
    {
      optionId: "opt-1",
      strengths: ["Zero commute hours", "Location independence", "Lower burnout risk"],
      weaknesses: ["$25k lower compensation", "Less casual executive interaction"],
      opportunities: ["Opportunity to move to lower COL region", "Extra 10 hours/week for personal projects"],
      threats: ["Risk of being overlooked for promotions against in-office peers"]
    },
    {
      optionId: "opt-2",
      strengths: ["+$25k higher income", "Stronger peer mentorship", "Fast-track promotions"],
      weaknesses: ["Commute fatigue", "Reduced personal free time", "Parking/transit expenses"],
      opportunities: ["Faster house down payment accumulation", "Strong local industry network"],
      threats: ["Potential shift from hybrid (3 days) to full 5-day office mandate"]
    }
  ],
  executiveSummary: {
    recommendedOptionId: "opt-1",
    confidenceScore: 86,
    verdictTitle: "Offer A ($140k Remote) is the strategic winner based on your high priority for commute avoidance and free time.",
    keyTiebreakerFactor: "When accounting for the ~400 hours/year spent commuting in Offer B plus ~$4,200 in transit expenses, Offer A's effective hourly rate is actually higher while preserving your quality of life.",
    blindSpotsToConsider: [
      "Can you negotiate Offer A up by $5k-$10k before signing?",
      "Does Offer B's hybrid policy have a history of turning into mandatory 5-day in-office?"
    ]
  },
  gutCheckQuestions: [
    {
      question: "If you woke up tomorrow and Offer A was rescinded, what is your immediate visceral reaction?",
      optionAFeeling: "Relief (you secretly preferred the higher salary of Offer B)",
      optionBFeeling: "Deep disappointment (you truly wanted the remote freedom of Offer A)"
    },
    {
      question: "In 3 years, which memory will you cherish more?",
      optionAFeeling: "The 1,200 hours of free personal time saved from commuting",
      optionBFeeling: "The extra ~$50,000 net cash accumulated in your house savings"
    }
  ]
};
