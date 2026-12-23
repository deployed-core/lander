export type ContentBlock =
  | { type: "paragraph"; text: string; lead?: boolean }
  | { type: "heading"; text: string; id: string; kicker?: string }
  | { type: "subheading"; text: string; id: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] }
  | {
      type: "figure-transition";
      label: string;
      sublabel: string;
      caption: string;
      inputState: { label: string; items: string[] };
      functionBox: { label: string; name: string; detail: string };
      outputState: { label: string; items: string[] };
      equation: { input: string; output: string };
    }
  | {
      type: "figure-strategy";
      label: string;
      sublabel: string;
      caption: string;
      steps: { title: string; description: string }[];
    }
  | { type: "example-note"; text: string }
  | {
      type: "figure-workflow";
      label: string;
      caption: string;
      before: {
        tag: string;
        title: string;
        steps: { title: string; description: string; owner?: string; highlight?: boolean }[];
        summary: string;
      };
      after: {
        tag: string;
        title: string;
        steps: { title: string; description: string; owner?: string; highlight?: boolean }[];
        summary: string;
      };
    }
  | {
      type: "figure-journey";
      label: string;
      caption?: string;
      steps: { number: string; title: string; description: string }[];
      checkpoint?: string;
    }
  | {
      type: "figure-metrics";
      label: string;
      sublabel?: string;
      caption: string;
      headers: string[];
      rows: string[][];
      valueRule?: string;
    }
  | {
      type: "figure-ownership";
      label: string;
      caption: string;
      items: { title: string; description: string }[];
    }
  | {
      type: "closing-block";
      eyebrow: string;
      quote: string;
      outcomes: string;
      prose: string;
    }
  | { type: "invitation"; title: string; description: string }
  | { type: "pull-quote"; text: string }
  | { type: "equation"; text: string }
  | {
      type: "case-study";
      company: string;
      deck: string;
      body: string[];
    }
  | { type: "references"; label?: string; note?: string; items: { title?: string; text: string; url: string; description?: string; logo?: string }[] }
  | {
      type: "figure-comparison";
      label: string;
      sublabel: string;
      caption: string;
      cases: {
        title: string;
        values: { amount: string; label: string }[];
        description: string;
      }[];
    }
  | {
      type: "figure-consumption";
      label: string;
      sublabel: string;
      caption: string;
      stages: {
        index: string;
        title: string;
        value: string;
        unit: string;
        description: string;
      }[];
      scenarios: { label: string; total: string }[];
      tableHeaders: string[];
      tableRows: string[][];
    }
  | {
      type: "figure-paths";
      label: string;
      sublabel: string;
      caption: string;
      paths: {
        steps: {
          index?: string;
          title: string;
          description: string;
          isResult?: boolean;
        }[];
      }[];
      lenses: { title: string; description: string }[];
    }
  | {
      type: "figure-conversion";
      label: string;
      startValue: string;
      endValue: string;
      description: string;
      bars: { label: string; percent: number; display: string }[];
      footnote: string;
    }
  | {
      type: "figure-metric-strip";
      metrics: { value: string; label: string }[];
    }
  | {
      type: "figure-deployment";
      label: string;
      sublabel: string;
      caption: string;
      steps: {
        number: string;
        title: string;
        description: string;
        isBoundary?: boolean;
      }[];
      feedback: string;
    };

export interface BlogPost {
  slug: string;
  date: string;
  isoDate: string;
  title: string;
  tag: string;
  description: string;
  readingTime: number;
  author: {
    name: string;
    role: string;
    avatar: string;
    avatarImage?: string;
    url?: string;
    linkedIn?: string;
  };
  gradient: string;
  coverImage?: string;
  coverInHero?: boolean;
  coverPosition?: string;
  keywords: string[];
  content: ContentBlock[];
}

const deployedTeam = {
  name: "The Deployed Team",
  role: "Strategy & Embedded Deployment",
  avatar: "D",
  avatarImage: "/icon.jpeg",
  url: "https://www.deployed.md",
};

const princeRaj = {
  name: "Prince Raj",
  role: "Partner & Tech Architect",
  avatar: "PR",
  avatarImage: "/assets/prince-raj.jpeg",
  url: "https://www.deployed.md",
  linkedIn: "https://www.linkedin.com/in/princexraj/",
};

const dibyoMajumder = {
  name: "Dibyo Majumder",
  role: "Co-founder & CEO",
  avatar: "DM",
  avatarImage: "/assets/dibyo-majumder.jpeg",
  url: "https://www.deployed.md",
  linkedIn: "https://www.linkedin.com/in/dibyo-majumder/",
};

export const posts: BlogPost[] = [
  {
    slug: "deployed-physiotherapy-case-study",
    date: "4 Nov 2026",
    isoDate: "2026-11-04",
    title: "Better conversations. More patients coming back.",
    tag: "Industry",
    description:
      "How Deployed connected patient context, scheduling and AI voice agents to improve patient engagement at a physiotherapy clinic, through three progressive iterations.",
    readingTime: 5,
    author: deployedTeam,
    gradient:
      "linear-gradient(135deg, #0d2818 0%, #325b45 50%, #4a8c6a 100%)",
    coverImage: "/assets/blog-deployed-physiotherapy-case-study-preview.png",
    coverInHero: false,
    keywords: [
      "physiotherapy AI",
      "healthcare AI",
      "patient engagement",
      "AI voice agent",
      "call-to-booking conversion",
      "clinic automation",
      "patient follow-up",
      "AI case study",
      "Deployed",
    ],
    content: [
      {
        type: "figure-conversion",
        label: "The conversion journey",
        startValue: "20%",
        endValue: "80%",
        description: "Reported call-to-booking conversion",
        bars: [
          { label: "Baseline", percent: 20, display: "20%" },
          { label: "Context", percent: 50, display: "50%" },
          { label: "Right timing", percent: 70, display: "70%" },
          { label: "24/7 inbound", percent: 80, display: "80%" },
        ],
        footnote:
          "Follow-up conversion through iteration two. Iteration three expands to inbound and new-patient enquiries.",
      },
      {
        type: "figure-metric-strip",
        metrics: [
          { value: "60 min", label: "daily information-gathering time saved" },
          { value: "4 hrs", label: "daily outbound calling time saved" },
          { value: "24/7", label: "inbound enquiry and booking support" },
        ],
      },
      {
        type: "paragraph",
        text: "For a physiotherapy clinic, the next appointment is part of an ongoing care journey. Yet the person calling to arrange it may have little visibility into that journey.",
        lead: true,
      },
      {
        type: "paragraph",
        text: "At the clinic Deployed worked with, follow-up appointments accounted for approximately 80% of recurring revenue. The front desk carried the responsibility of bringing patients back, but only 20% of follow-up calls converted into bookings.",
      },
      {
        type: "paragraph",
        text: "Staff were spending time preparing for and making calls, while the information needed for a meaningful conversation remained scattered across clinical records, prescriptions, calendars, and scheduling sheets.",
      },
      {
        type: "paragraph",
        text: "Deployed identified this workflow as a focused opportunity: improve the patient’s experience of follow-up while reducing the effort required to deliver it.",
      },
      {
        type: "figure-journey",
        label: "The system’s evolution",
        steps: [
          {
            number: "00",
            title: "Manual follow-ups",
            description:
              "Staff gather information across systems, then call patients to arrange follow-ups. Conversion: 20%.",
          },
          {
            number: "01",
            title: "Context for the team",
            description:
              "An AI assistance layer brings patient information and therapist availability together. Conversion: 50%.",
          },
          {
            number: "02",
            title: "Outbound voice + timing",
            description:
              "The same context powers a voice agent that calls when patients are available. Conversion: 70%.",
          },
          {
            number: "03",
            title: "Inbound care, 24/7",
            description:
              "The infrastructure expands to new-patient enquiries and existing-patient calls, around the clock. Conversion: 80%.",
          },
        ],
        checkpoint:
          "An additive approach: the clinic’s existing records, tools, and scheduling process remain the foundation at every stage.",
      },
      {
        type: "heading",
        text: "The challenge: calling without the full picture",
        id: "challenge",
      },
      {
        type: "paragraph",
        text: "The front desk knew a patient was due for a follow-up. Understanding how to make that conversation relevant required more work.",
      },
      {
        type: "paragraph",
        text: "What condition was the patient receiving treatment for? What did the prescribed care plan involve? Why did the clinician recommend another visit? When was the patient’s preferred therapist available?",
      },
      {
        type: "paragraph",
        text: "The answers lived in different places. Staff had to piece them together before calling, or conduct the conversation with incomplete context.",
      },
      {
        type: "paragraph",
        text: "A call intended to support ongoing care could become a routine request to book another appointment.",
      },
      {
        type: "paragraph",
        text: "Our starting question was clear:",
      },
      {
        type: "pull-quote",
        text: "How could we help the front desk conduct more personalised follow-ups, increase bookings, and spend less time coordinating information?",
      },
      {
        type: "heading",
        text: "Iteration one: equip the front desk with patient context",
        id: "iteration-one",
        kicker: "ITERATION 01",
      },
      {
        type: "paragraph",
        text: "We began by understanding how the team worked: the systems they used, the information they searched for, and the conversations they had with patients.",
      },
      {
        type: "paragraph",
        text: "The first iteration introduced a silent AI assistant that prepared the front-desk staff for each call. It brought together the patient’s condition, prescribed care plan, clinician-provided follow-up guidance, and therapist availability.",
      },
      {
        type: "paragraph",
        text: "Alongside that context, staff received guided conversation pointers to help them discuss the next visit in a way that was relevant to the patient.",
      },
      {
        type: "paragraph",
        text: "The conversation could now connect the proposed appointment to the patient’s care journey and offer a suitable slot with their preferred therapist.",
      },
      {
        type: "list",
        items: [
          "60 minutes saved daily on gathering information from multiple sources.",
          "Call-to-booking conversion increased from 20% to 50%.",
        ],
      },
      {
        type: "paragraph",
        text: "This first iteration showed that giving the team better context could improve both operational efficiency and the quality of patient engagement.",
      },
      {
        type: "heading",
        text: "Iteration two: automate follow-ups and reach patients at the right time",
        id: "iteration-two",
        kicker: "ITERATION 02",
      },
      {
        type: "paragraph",
        text: "With contextual assistance established, we extended the same foundation to an outbound AI voice agent.",
      },
      {
        type: "paragraph",
        text: "The agent connected with the clinic’s health management systems and existing scheduling management sheet, bringing patient context and appointment availability into the conversation.",
      },
      {
        type: "paragraph",
        text: "It could place scheduled calls, check whether it was a convenient time to speak, conduct a care check-in, understand patient concerns, explain follow-up guidance from the care plan, and help arrange the next appointment.",
      },
      {
        type: "paragraph",
        text: "The next improvement came from aligning calls with the patient’s availability. Even a relevant conversation needs to happen when the patient has time to engage.",
      },
      {
        type: "paragraph",
        text: "By combining personalised context with better timing, conversion increased from 50% to 70%—another 20 percentage points, reaching 50 percentage points above the original baseline.",
      },
      {
        type: "paragraph",
        text: "The voice agent also saved four hours of daily outbound calling time, freeing the front desk to focus on in-clinic patients and work requiring human attention.",
      },
      {
        type: "paragraph",
        text: "The experience was designed to feel warm and conversational, informed by the patient’s prescribed care, and helpful in moving towards an appropriate booking.",
      },
      {
        type: "heading",
        text: "Iteration three: handle inbound enquiries and welcome new patients, 24/7",
        id: "iteration-three",
        kicker: "ITERATION 03",
      },
      {
        type: "paragraph",
        text: "The third iteration expanded the system to incoming calls from existing and prospective patients.",
      },
      {
        type: "paragraph",
        text: "Using the same connected infrastructure, the voice agent could capture initial enquiries, understand requirements, guide patients towards the appropriate specialty or clinician for an initial assessment, and support appointment scheduling.",
      },
      {
        type: "paragraph",
        text: "This brought the benefits of contextual engagement to the beginning of the patient journey.",
      },
      {
        type: "paragraph",
        text: "New patients could receive attention whenever they called. Existing patients could access scheduling support beyond front-desk operating hours. The team was also freed from handling routine initial enquiries.",
      },
      {
        type: "paragraph",
        text: "With effective new-patient engagement and 24/7 inbound coverage, reported call-to-booking conversion reached 80%, a further 10-percentage-point improvement.",
      },
      {
        type: "paragraph",
        text: "The scope now covered both ongoing follow-up engagement and the first interaction with a new patient.",
      },
      {
        type: "heading",
        text: "Connected operations, visible performance",
        id: "connected",
      },
      {
        type: "paragraph",
        text: "Across the workflow, agents recorded interactions and outcomes in the clinic’s CRM. A visual dashboard gave the team visibility into performance and booking outcomes.",
      },
      {
        type: "paragraph",
        text: "This connected outreach, enquiry handling, and scheduling to a shared operational record. The clinic could see how the workflow was performing and use conversation insights to guide further improvements.",
      },
      {
        type: "paragraph",
        text: "Each call created an opportunity to understand patient needs more clearly and refine the experience over time.",
      },
      {
        type: "heading",
        text: "The results: more bookings and more capacity",
        id: "results",
      },
      {
        type: "figure-metrics",
        label: "Results across iterations",
        caption:
          "The first two iterations measured follow-up conversion. The third broadened the workflow to include inbound and new-patient enquiries; its reported conversion figure reflects that expanded scope.",
        headers: [
          "Stage",
          "Operational improvement",
          "Reported call-to-booking conversion",
        ],
        rows: [
          [
            "Baseline",
            "Follow-up calls with fragmented patient context",
            "20%",
          ],
          [
            "Iteration one",
            "Patient context and guided conversations for front-desk staff",
            "50%",
          ],
          [
            "Iteration two",
            "Contextual voice agents calling around patient availability",
            "70%",
          ],
          [
            "Iteration three",
            "24/7 inbound handling, including new-patient enquiries",
            "80%",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Alongside the conversion gains, the clinic saved 60 minutes daily on information gathering in the first iteration and four hours daily on outbound calling in the second.",
      },
      {
        type: "paragraph",
        text: "These improvements gave the clinic more capacity to engage patients without increasing routine front-desk calling work at the same pace.",
      },
      {
        type: "heading",
        text: "One workflow, meaningful business impact",
        id: "approach",
      },
      {
        type: "paragraph",
        text: "Deployed started with a specific operational challenge closely tied to patient experience and recurring revenue.",
      },
      {
        type: "paragraph",
        text: "We first equipped the team with the information they needed. We then extended that context to voice agents, improved call timing, and expanded the system to support incoming enquiries around the clock.",
      },
      {
        type: "paragraph",
        text: "Each iteration addressed a clear constraint and built on the infrastructure already in place.",
      },
      {
        type: "paragraph",
        text: "For the clinic, the outcome was more effective patient engagement, higher booking conversion, and greater capacity for the front desk to focus on the people in front of them.",
      },
      {
        type: "invitation",
        title:
          "Want to identify where AI could improve patient experience and operational capacity in your clinic?",
        description: "Get in touch with the Deployed team.",
      },
    ],
  },
  {
    slug: "deployed-launches-in-the-uae",
    date: "24 Oct 2026",
    isoDate: "2026-10-24",
    title: "Deployed launches in the UAE",
    tag: "Industry",
    description:
      "Bringing applied AI and embedded solution engineering to UAE businesses",
    readingTime: 2,
    author: deployedTeam,
    gradient:
      "linear-gradient(135deg, #031430 0%, #0d3b8e 50%, #1a6bc4 100%)",
    coverImage: "/assets/blog-deployed-launches-in-the-uae-preview.png",
    coverPosition: "center 80%",
    keywords: [
      "UAE AI",
      "applied AI",
      "enterprise AI",
      "agentic systems",
      "embedded deployment",
      "AI transformation",
      "Deployed UAE launch",
    ],
    content: [
      {
        type: "paragraph",
        text: "Deployed is launching in the UAE to help SMBs and enterprises improve how their businesses operate with AI and agentic systems. We bring together business strategy and embedded solution engineering, working alongside teams to turn operational priorities into systems they can use every day.",
        lead: true,
      },
      {
        type: "paragraph",
        text: "Our expansion builds on experience serving enterprises in healthcare, banking and utilities. That experience shapes our focus on understanding how each business operates and embedding AI into established workflows, with clear accountability for performance. We bring this practical perspective to our work with UAE businesses.",
      },
      {
        type: "heading",
        text: "AI is becoming part of everyday operations.",
        id: "ai-everyday-operations",
      },
      {
        type: "paragraph",
        text: "Across the UAE, AI is becoming part of the work that keeps businesses running. In banking, advanced analytics helps relationship managers understand customers and act on relevant opportunities. Utilities are using AI to handle customer enquiries in Arabic and English, while logistics operators use it to identify bottlenecks in the movement of goods. These deployments point to a practical opportunity: helping people make better decisions and increasing the capacity of existing operations.",
      },
      {
        type: "paragraph",
        text: "Extending that progress across an organisation takes sustained work. Regional research shows that broad AI adoption has yet to translate consistently into deployment at scale. A useful capability still needs access to the right data, a place in the workflow and a team responsible for its performance. For business leaders, the next step is deciding where AI can make a meaningful difference and what must change for that improvement to last.",
      },
      {
        type: "heading",
        text: "Start with the business outcome.",
        id: "start-with-business-outcome",
      },
      {
        type: "paragraph",
        text: "That is where Deployed focuses. We start with the business outcome and work backwards. Our teams map how work gets done, identify constraints and establish a baseline before recommending what to build. The starting point might be a healthcare provider looking to improve patient follow-ups, a financial services team seeking faster case handling, or a utility aiming for more consistent service. Each engagement begins with a specific operational need and an agreed measure of success.",
      },
      {
        type: "paragraph",
        text: "We then work alongside the people responsible for that process to build and integrate AI into the systems they already use. Deployment includes defining where an agent can act, when a person should review its work and how exceptions are handled. Once the workflow is in use, we measure its performance against the agreed baseline and refine it with the team. The aim is an improvement that holds up in daily operations.",
      },
      {
        type: "heading",
        text: "A procedural change. Shared ownership.",
        id: "procedural-change-shared-ownership",
      },
      {
        type: "paragraph",
        text: "We see AI transformation as a procedural change. It changes how decisions are made, how responsibilities are assigned and how people spend their time. The organisation brings its understanding of the business; Deployed brings the engineering and delivery discipline to put that knowledge to work. This shared ownership is central to our approach.",
      },
      {
        type: "invitation",
        title: "Bring us a workflow worth improving.",
        description:
          "We are bringing this approach to businesses across the UAE. If your team has a workflow to improve or an AI initiative ready for deployment, we would welcome a conversation. Initial evaluations and scope discovery are offered at no charge, so we can begin by understanding the opportunity and defining what success should look like.",
      },
      {
        type: "references",
        label: "Insights from",
        note: "Supporting sources for the market context in the article. Examples describe deployments by other organisations and do not imply a relationship with Deployed.",
        items: [
          {
            logo: "/assets/logo-mckinsey.svg",
            title: "McKinsey & Company",
            text: "How a UAE bank transformed to lead with AI and advanced analytics",
            url: "https://www.mckinsey.com.br/en/our-insights/how-a-uae-bank-transformed-to-lead-with-ai-and-advanced-analytics",
            description:
              "The Emirates NBD case describes analytics embedded in existing applications, including insights used by relationship managers.",
          },
          {
            logo: "/assets/logo-dewa.webp",
            title: "DEWA",
            text: "Rammas virtual employee handled 1.6 million enquiries in 2025",
            url: "https://dewa.gov.ae/en/about-us/media-publications/latest-news/2026/1/dewas-virtual-employee-rammas-handled",
            description:
              "DEWA reports that its virtual assistant handled more than 1.6 million enquiries in Arabic and English during 2025.",
          },
          {
            logo: "/assets/logo-dp-world.svg",
            title: "DP World",
            text: "Is artificial intelligence the key to resilient supply chains",
            url: "https://www.dpworld.com/en/insights/is-artificial-intelligence-the-key-to-resilient-supply-chains",
            description:
              "AI-enabled terminal systems at Jafza in Dubai track container movements, equipment and vehicles to identify bottlenecks.",
          },
        ],
      },
    ],
  },
  {
    slug: "ai-strategy-for-enterprises-and-smbs",
    date: "21 Oct 2026",
    isoDate: "2026-10-21",
    title: "AI Strategy for Enterprises & SMBs: Start with the Process",
    tag: "Industry",
    description:
      "How existing operations become the foundation for AI-enabled productivity and scale — Deployed's perspective on process-first AI strategy, supported by enterprise and SMB workflow stories from Komatsu, Hiscox, C.H. Robinson, and more.",
    readingTime: 6,
    author: dibyoMajumder,
    gradient:
      "linear-gradient(135deg, #0a1628 0%, #1a3a6e 50%, #2563eb 100%)",
    coverImage: "/assets/blog-ai-strategy-for-enterprises-and-smbs-preview.png",
    keywords: [
      "AI strategy",
      "enterprise AI",
      "SMB AI",
      "AI workflow redesign",
      "process automation",
      "AI deployment",
      "operational efficiency",
      "AI productivity",
      "Dibyo Majumder",
      "Komatsu AI",
      "Hiscox AI",
      "C.H. Robinson AI agents",
      "Permanente Medical Group AI",
      "Incra Group AI",
      "McKinsey State of AI",
      "workflow automation",
      "AI transformation",
      "embedded AI",
      "cognitive automation",
    ],
    content: [
      {
        type: "paragraph",
        text: "Every business has a process that its team knows takes more effort than it should. It may be the quotation that sits in an inbox, the invoice entered into several systems, or the routine request that needs an experienced employee’s attention before it can move forward. The work gets done, but at a cost that becomes harder to absorb as the business grows.",
        lead: true,
      },
      {
        type: "quote",
        text: "That is where we believe AI strategy begins: with a process already in production and an operational inefficiency worth resolving. Understanding that process gives the strategy its purpose. The products, models, and systems come into focus once the business knows what it wants to improve.",
      },
      {
        type: "paragraph",
        text: "For enterprises and SMBs, this makes AI enablement a question of how the organisation works. Where does effort accumulate? What keeps a task waiting? Why does serving more customers require more people doing the same work? Behind these questions is a practical ambition: improve productivity so the business can grow without a proportional expansion of its workforce.",
      },
      {
        type: "heading",
        text: "The cognitive work inside the process",
        id: "the-cognitive-work-inside-the-process",
      },
      {
        type: "paragraph",
        text: "A process often looks straightforward from a distance. Inside it, people are gathering context, interpreting information, deciding what matters, and working out what to do next. They then carry that decision into another system or pass the work to someone else. Much of what appears to be administration contains small acts of cognition repeated throughout the day.",
      },
      {
        type: "paragraph",
        text: "AI creates an opportunity to redistribute that effort. From predictive systems to generative AI and decision modelling, its capabilities can support work that draws on human cognition: recognising patterns, understanding documents, generating responses, and evaluating possible next steps. The opportunity becomes clearer when those capabilities are considered against the actual demands of a process.",
      },
      {
        type: "paragraph",
        text: "An answer, however, is often only part of the work. The result still needs to reach the customer, update a record, trigger an approval, or initiate another activity. Connecting AI’s cognitive capabilities with the ability to act allows a workflow to progress across these steps. The system can interpret what has arrived, prepare what is needed, and carry the work forward within the authority it has been given.",
      },
      {
        type: "paragraph",
        text: "These two foundations—supporting cognition and enabling action—give AI strategy much of its practical reach. The appropriate combination depends on the operation. A recommendation may be sufficient in one setting; another may benefit from a workflow that completes routine tasks autonomously and brings exceptions to a person. The strategy lies in designing that relationship around the outcome the business needs.",
      },
      {
        type: "heading",
        text: "From executing tasks to reviewing work",
        id: "from-executing-tasks-to-reviewing-work",
      },
      {
        type: "paragraph",
        text: "As more preparation and routine execution move into the workflow, the human role changes with them. People can move from performing every task to reviewing prepared work, supervising progress, and exercising judgment where it matters most. Their expertise remains central, but it can support a greater volume of work because less of their day is consumed by getting each task ready for a decision.",
      },
      {
        type: "paragraph",
        text: "For a smaller business, this can release capacity that previously sat with a few overextended people. For an enterprise, it can improve a process repeated across teams, locations, and thousands of transactions. In both cases, the value comes from changing the relationship between the work required and the resources needed to complete it.",
      },
      {
        type: "heading",
        text: "Making the workflow work in production",
        id: "making-the-workflow-work-in-production",
      },
      {
        type: "paragraph",
        text: "That change has to hold up inside everyday operations. The team’s knowledge, existing systems, working habits, and unusual cases all shape whether a workflow succeeds. Working alongside the people who own the process makes those realities part of the design. At Deployed, this is why we see AI transformation as a procedural change, with implementation embedded in the operation it is intended to improve.",
      },
      {
        type: "paragraph",
        text: "The commercial test follows the same logic. A baseline establishes what completing the work costs today—in time, labour, errors, or delayed service. The redesigned workflow must improve that position after accounting for its own running costs, maintenance, and human review. Capacity released becomes valuable when the business uses it to serve customers better, handle more work, or reduce the cost of delivery.",
      },
      {
        type: "quote",
        text: "This is the operating model we see AI enabling: people applying their expertise across a larger body of work, supported by systems that can understand enough to help and act within a defined scope. The organisation gains room to scale because the effort required for each additional customer or transaction becomes smaller.",
      },
      {
        type: "heading",
        text: "What this looks like in practice",
        id: "what-this-looks-like-in-practice",
      },
      {
        type: "paragraph",
        text: "Published deployments show what this can look like in practice. The following businesses began with different operating constraints, but each changed a complete piece of work and reported a concrete result.",
      },
      {
        type: "case-study",
        company: "Komatsu Australia",
        deck: "Removing repeated work from invoice processing",
        body: [
          "A three-person parts team was reading supplier invoices, entering data into spreadsheets, checking purchase orders, and entering information again into a legacy mainframe. Delays carried through to receiving and shipping parts.",
          "Komatsu connected AI document extraction with automated validation and data entry, including integration with a mainframe that had no API.",
          "A 2023 Microsoft customer story reported 1,100 invoices processed in three weeks and estimated annual savings of <strong>300 hours</strong> for one supplier. The existing operation gained capacity through a workflow built around its systems.",
        ],
      },
      {
        type: "case-study",
        company: "Hiscox",
        deck: "Giving underwriters work that is ready to review",
        body: [
          "Preparing an insurance quote involved extracting and assembling information from broker submissions before an underwriter could assess it.",
          "Hiscox combined its underwriting platform with generative AI to process eligible risks and prepare a broker email with pricing and other details for underwriter review.",
          "The workflow went live in August 2024, initially covering specified renewals in its sabotage and terrorism business, with quotes available within minutes. Preparation became faster while specialist judgment remained with the underwriter.",
        ],
      },
      {
        type: "case-study",
        company: "Incra Group",
        deck: "Creating capacity inside a smaller professional team",
        body: [
          "The Australian accounting and advisory firm was winning clients faster than it could hire accountants. Compliance preparation and reconciliations were consuming the time of skilled staff.",
          "It introduced AI into tax, accounting, and client-service workflows, retaining professional review and judgment.",
          "Its provider, Combinely, reports more than <strong>1,000 automated tasks</strong> monthly and a <strong>39%</strong> reduction in manual data processing across deployed workflows. The change gave a team of more than 20 people additional capacity within its core service delivery. These results are vendor-reported.",
        ],
      },
      {
        type: "case-study",
        company: "C.H. Robinson",
        deck: "Turning incoming requests into executable work",
        body: [
          "Freight requests arrive through emails and attachments that someone must interpret before preparing a quote or creating an order.",
          "C.H. Robinson deployed agents that carry those requests into pricing and order creation.",
          "In a 2025 release, it reported quotes in <strong>32 seconds</strong> and order creation in about <strong>90 seconds</strong>. Its orders agent was processing 5,500 truckload orders a day and saving <strong>600 labour hours daily</strong>, according to the company. The workflow connects understanding a request to completing the operational steps that follow.",
        ],
      },
      {
        type: "case-study",
        company: "The Permanente Medical Group",
        deck: "Giving physicians time back within care",
        body: [
          "Documenting patient visits added work during appointments and after the working day.",
          "Ambient AI scribes were introduced to draft notes from physician–patient conversations, reducing the documentation burden while physicians retained responsibility for care.",
          "An April 2025 analysis covered 7,260 physicians and more than 2.5 million encounters, reporting savings equivalent to <strong>1,794 working days</strong>. Among surveyed physicians, <strong>84%</strong> reported a positive effect on patient interactions. A change to an administrative workflow also created more room for the interaction at the centre of the service.",
        ],
      },
      {
        type: "paragraph",
        text: "These stories reflect a broader finding. In McKinsey’s March 2025 State of AI survey, workflow redesign had the strongest relationship with reported EBIT impact from generative AI among 25 organisational attributes examined. Only 21% of respondents whose organisations used generative AI said they had fundamentally redesigned at least some workflows. The survey establishes an association, rather than causation, but reinforces the importance of how AI is embedded into work.",
      },
      {
        type: "heading",
        text: "Where to begin",
        id: "where-to-begin",
      },
      {
        type: "paragraph",
        text: "For a business deciding where to begin, the opportunity is often already visible to its team. There is work they repeat, information they struggle to assemble, or a queue they cannot clear as demand grows. Understanding that constraint gives AI strategy a useful starting point. Resolving it through a workflow the team can operate, measure, and own is how the strategy becomes part of the business.",
      },
      {
        type: "references",
        label: "Sources and reporting notes",
        items: [
          {
            title: "Komatsu Australia",
            text: "Komatsu Australia achieves end-to-end automation with Power Automate (7 June 2023)",
            url: "https://www.microsoft.com/en/customers/story/1628106064451804013-komatsu-australia-manufacturing-power-automate",
            description:
              "Annual savings are a company estimate for one supplier.",
          },
          {
            title: "Hiscox",
            text: "Generative AI-enhanced lead underwriting model goes live (12 August 2024)",
            url: "https://www.hiscoxgroup.com//news/press-releases/2024/12-08-24",
            description:
              "Results apply to the stated initial deployment scope.",
          },
          {
            title: "Incra Group",
            text: "Incra Group customer story — Combinely",
            url: "https://www.combinely.ai/customers/incra-group",
            description:
              "Performance figures are vendor-reported; the 39% reduction applies to manual data processing across deployed workflows.",
          },
          {
            title: "C.H. Robinson",
            text: "AI Fleet Surpasses 30 Agents (2025)",
            url: "https://www.chrobinson.com/en-us/about-us/newsroom/news/2025/ch-robinson-scales-fleet-of-ai-agents-past-30/",
            description:
              "Processing volumes, turnaround times, and labour savings are company-reported.",
          },
          {
            title: "The Permanente Medical Group",
            text: "AI scribes save physicians time, improve patient interactions and work satisfaction (7 April 2025)",
            url: "https://permanente.org/analysis-ai-scribes-save-physicians-time-improve-patient-interactions-and-work-satisfaction/",
            description:
              "Analysis published in NEJM Catalyst. Patient-interaction results reflect surveyed physicians.",
          },
          {
            title: "McKinsey & Company",
            text: "The state of AI: How organizations are rewiring to capture value (12 March 2025)",
            url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-how-organizations-are-rewiring-to-capture-value",
            description:
              "Findings reflect survey associations and self-reported outcomes.",
          },
        ],
      },
    ],
  },
  {
    slug: "modus-operandi",
    date: "14 Sept 2026",
    isoDate: "2026-09-14",
    title: "Modus operandi for a better operating state",
    tag: "Industry",
    description:
      "Deployed is the function that transitions your organisation to a better operating state. Our approach to strategy, embedded AI deployment and measurable operating leverage.",
    readingTime: 7,
    author: deployedTeam,
    gradient:
      "linear-gradient(135deg, #012057 0%, #163be8 50%, #3f7ae0 100%)",
    coverImage: "/assets/blog-modus-operandi-preview.png",
    keywords: [
      "AI deployment",
      "enterprise AI strategy",
      "operating leverage",
      "embedded AI",
      "forward-deployed engineering",
      "AI transformation",
      "workflow automation",
    ],
    content: [
      {
        type: "heading",
        text: "Deployed is the function.",
        id: "transition",
      },
      {
        type: "paragraph",
        text: "We think of an organisation as an operating state: its processes, data, business context and KPIs. Our team engineer solutions that transitions that state.",
        lead: true,
      },
      {
        type: "paragraph",
        text: "The output is operating leverage. Our work is solution engineering for that transition, delivered through strategy and embedded deployment.",
      },
      {
        type: "figure-transition",
        label: "The transition function",
        sublabel: "State → State",
        caption: "A change in the way the organisation operates, measured through business performance.",
        inputState: {
          label: "Your operating state",
          items: ["Processes", "Data", "Business context", "KPIs"],
        },
        functionBox: {
          label: "The transition function",
          name: "Deployed( )",
          detail: "Strategy\n+ embedded deployment",
        },
        outputState: {
          label: "Operating leverage",
          items: ["Efficiency", "Enhanced workflows", "Autonomy", "Throughput"],
        },
        equation: {
          input: "Deployed(processes, data, business context, KPIs)",
          output: "→ efficiency, enhanced workflows, autonomy, throughput",
        },
      },
      {
        type: "heading",
        text: "Business first. Technology follows.",
        id: "strategy",
      },
      {
        type: "paragraph",
        text: "Our strategy starts with your KPIs and traces through your processes, data and constraints towards technology. We identify what is worth improving before deciding what to build. We bring over a decade of experience as founders and technologists; your business metrics define success.",
      },
      {
        type: "paragraph",
        text: "A slow process is a starting point for investigation. We look at where work waits, what information is missing and which decisions need human judgment. Only then can we determine whether AI can improve the result within your cost, time and operational constraints.",
      },
      {
        type: "figure-strategy",
        label: "The strategy sequence",
        sublabel: "Business → Technology",
        caption: "Each technology decision must trace back to a business outcome.",
        steps: [
          { title: "Business KPI", description: "What result needs to improve?" },
          { title: "Process", description: "How does the work happen today?" },
          { title: "Bottleneck", description: "Where does performance suffer?" },
          { title: "Data & constraints", description: "What information and boundaries matter?" },
          { title: "Intervention", description: "What is worth engineering?" },
          { title: "Measured outcome", description: "Did the change improve the KPI?" },
        ],
      },
      {
        type: "heading",
        text: "Embed with the team. Improve the connected system.",
        id: "embedded",
      },
      {
        type: "paragraph",
        text: "Isolated task automations are insufficient. We work alongside your teams, across departments, to understand how work moves and engineer improvements in the right sequence. AI should strengthen your workflows without forcing your organisation to conform to a generic application. We deliver a first version in weeks, then refine it with your team through production and adoption.",
      },
      {
        type: "paragraph",
        text: "Consider a request that crosses several teams. Preparing the request faster has limited value if it still waits for missing information or a manual handoff. The opportunity is to improve the connected workflow, with clear responsibilities at every step.",
      },
      {
        type: "example-note",
        text: "Illustrative workflow. The example below explains our approach. It is not a customer case study or a claim of measured results.",
      },
      {
        type: "figure-workflow",
        label: "One request, two operating states",
        caption: "The design objective: reduce coordination effort while keeping judgment and accountability explicit. Actual gains must be measured against the starting workflow.",
        before: {
          tag: "Before",
          title: "Manual coordination",
          steps: [
            { title: "Request arrives", description: "A team member reads and routes it." },
            { title: "Gather context", description: "Someone searches for supporting information." },
            { title: "Check with another team", description: "Missing details trigger a follow-up." },
            { title: "Review and decide", description: "The decision-maker assembles the full picture." },
            { title: "Update systems", description: "Someone records the decision and next steps." },
          ],
          summary: "Work depends on repeated manual coordination.",
        },
        after: {
          tag: "After",
          title: "Connected execution",
          steps: [
            { title: "Request arrives", description: "The team receives it in the existing workflow." },
            { title: "Prepare the context", description: "Assemble information from permitted sources.", owner: "AI assists", highlight: true },
            { title: "Surface gaps and exceptions", description: "Flag what needs attention before review.", owner: "AI assists", highlight: true },
            { title: "Review the prepared case", description: "The accountable person decides and approves.", owner: "Human judgment" },
            { title: "Execute approved actions", description: "Update connected systems; record progress and usage.", highlight: true },
          ],
          summary: "The team spends more attention on decisions and exceptions.",
        },
      },
      {
        type: "paragraph",
        text: "Deployment progresses through a feedback loop. We establish how work happens, build the first useful version, learn from the people using it and measure the change before handoff.",
      },
      {
        type: "figure-journey",
        label: "From understanding to ownership",
        steps: [
          { number: "01", title: "Understand", description: "Map the workflow, baseline and constraints." },
          { number: "02", title: "Build", description: "Deliver a first version in weeks." },
          { number: "03", title: "Refine", description: "Use team feedback to reach production." },
          { number: "04", title: "Measure", description: "Verify improvement and running costs." },
          { number: "05", title: "Hand over", description: "Equip the team to operate and adapt." },
        ],
        checkpoint: "The handoff condition: measurable improvement, adoption within the team and the ability to sustain the new operating state.",
      },
      {
        type: "heading",
        text: "Make the economics accountable.",
        id: "economics",
      },
      {
        type: "paragraph",
        text: "Before building, we agree on outcomes, measurement and cost constraints. AI usage, costs and performance remain visible. We engineer within operational and data constraints so AI creates value without becoming a liability. The improvement must be worth substantially more than the cost of making and maintaining the transition.",
      },
      {
        type: "paragraph",
        text: "Measurement starts with the current state. For the illustrative request workflow, we would agree on measures such as the following. The baseline and target come from your business; they are not assumed in advance.",
      },
      {
        type: "figure-metrics",
        label: "What we would measure",
        sublabel: "Illustrative framework",
        caption: "A decision rule, not a forecast. Faster processing alone does not establish financial value; the business benefit must be evidenced.",
        headers: ["Measure", "What it tells us"],
        rows: [
          ["Cycle time", "How long a request takes from arrival to completion."],
          ["Throughput", "How many requests the team completes over a comparable period."],
          ["Quality", "How often requests need correction, rework or escalation."],
          ["Running cost", "The cost of AI usage and ongoing system operation."],
          ["Business value", "Whether the measured benefit justifies transition and maintenance costs."],
        ],
        valueRule: "Value created > cost of transition + cost of sustaining it",
      },
      {
        type: "heading",
        text: "Hand over control. Build for change.",
        id: "ownership",
      },
      {
        type: "paragraph",
        text: "Deployment is complete when the improvement is measurable and your team can sustain it. You retain control of your data, workflows and systems, with self-service dashboards to operate and adapt them. We design for evolving AI models and technology so adopting improvements does not require rebuilding the whole workflow.",
      },
      {
        type: "paragraph",
        text: "In practice, that means making the system understandable and manageable for the people who own the process. New model capabilities should be evaluated against the same outcomes, cost limits and operating requirements before being adopted.",
      },
      {
        type: "figure-ownership",
        label: "What stays with your organisation",
        caption: "The handoff transfers day-to-day operating control to your team.",
        items: [
          { title: "Enhanced workflows", description: "A working process adopted by the team, with clear responsibilities." },
          { title: "Self-service controls", description: "Dashboards and controls to manage the system and make supported changes." },
          { title: "Visibility & ownership", description: "Control of your data and workflows, with AI usage and costs visible to the business." },
          { title: "Room to evolve", description: "A system designed to accommodate newer models, with maintenance support available when needed." },
        ],
      },
      {
        type: "closing-block",
        eyebrow: "06 / Our standard",
        quote: "A deployment succeeds when your team can sustain a measurable improvement at a cost that makes business sense.",
        outcomes: "You pay for outcomes, not the implementation of agentic infrastructure.",
        prose: "Our responsibility is to deliver a better operating state your organisation can own and sustain.",
      },
      {
        type: "invitation",
        title: "Bring us one workflow worth improving.",
        description: "Let’s define the transition—and how we’ll prove its value.",
      },
    ],
  },
  {
    slug: "ai-tokenomics",
    date: "21 Sept 2026",
    isoDate: "2026-09-21",
    title:
      "AI Tokenomics: The Enterprise Question Behind Every AI Workflow",
    tag: "Technology",
    description:
      "AI tokenomics is the way an enterprise understands, allocates, prices, and optimises token consumption across its workflows. It treats tokens not just as a technical metric, but as a unit for the commercialisation of artificial intelligence.",
    readingTime: 3,
    author: princeRaj,
    gradient:
      "linear-gradient(135deg, #010613 0%, #072a78 50%, #0b3d9e 100%)",
    coverImage: "/assets/blog-ai-tokenomics-preview.png",
    keywords: [
      "AI tokenomics",
      "enterprise AI",
      "token consumption",
      "AI workflow",
      "FinOps",
      "token economics",
      "AI cost optimization",
      "enterprise workflow",
      "AI unit economics",
      "Prince Raj",
      "Deployed",
    ],
    content: [
      {
        type: "paragraph",
        text: "Enterprise conversations around AI are changing.",
        lead: true,
      },
      {
        type: "paragraph",
        text: "Earlier, the focus was largely on whether AI could be added to a workflow. Today, the questions are more specific:",
      },
      {
        type: "list",
        items: [
          "How many tokens will this operation consume?",
          "What value will those tokens create?",
          "Where will costs increase?",
          "And can the workflow be designed to use tokens more efficiently?",
        ],
      },
      {
        type: "paragraph",
        text: "These questions point to an emerging enterprise priority: AI tokenomics.",
      },
      {
        type: "pull-quote",
        text: "AI tokenomics is the way an enterprise understands, allocates, prices, and optimises token consumption across its workflows. It treats tokens not just as a technical metric, but as a unit for the commercialisation of artificial intelligence.",
      },
      {
        type: "heading",
        text: "An emerging FinOps problem",
        id: "an-emerging-finops-problem",
      },
      {
        type: "paragraph",
        text: "This makes AI an increasingly important FinOps problem.",
      },
      {
        type: "paragraph",
        text: "Every action in an AI workflow consumes tokens: prompting, context retrieval, tool invocation, memory management, reasoning, and response generation. As AI becomes one of the fastest-growing categories of enterprise expenditure, token consumption needs to be managed with the same attention given to other business costs.",
      },
      {
        type: "paragraph",
        text: "The cost is not driven by one thing alone. Token consumption depends on:",
      },
      {
        type: "list",
        items: [
          "The complexity of the prompt",
          "How context is handled",
          "Tool architecture and its use",
          "The architecture of the enterprise workflow",
          "The agents used in internal operations",
        ],
      },
      {
        type: "paragraph",
        text: "A small change in any of these areas can create a significant difference in token consumption and cost.",
      },
      {
        type: "heading",
        text: "From accounting to economics",
        id: "from-accounting-to-economics",
      },
      {
        type: "paragraph",
        text: "But token accounting alone is not enough.",
      },
      {
        type: "pull-quote",
        text: "Token accounting tells us how many tokens have already been consumed. Tokenomics asks a more important question: how should tokens be planned and used so that they generate more value than cost?",
      },
      {
        type: "paragraph",
        text: "This is the difference between tracking AI usage and designing an AI workflow that makes economic sense.",
      },
      {
        type: "heading",
        text: "Where the tokens go",
        id: "where-the-tokens-go",
      },
      {
        type: "paragraph",
        text: "To understand this, consider a workflow for analysing internal sales documents.",
      },
      {
        type: "paragraph",
        text: "The workflow has three stages:",
      },
      {
        type: "figure-journey",
        label: "Token consumption across workflow stages",
        steps: [
          {
            number: "01",
            title: "Sales Document Ingestion",
            description: "The documents become the input context for the AI workflow.",
          },
          {
            number: "02",
            title: "Sales Reasoning and Analysis",
            description: "The system identifies sales trends, compares regional performance, and highlights customer risks.",
          },
          {
            number: "03",
            title: "Sales Summary Generation",
            description: "The output is built on the document ingestion and reasoning that happened before it.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Assume that the sales documents include eight files. Each file contains 35 pages, and each page corresponds to approximately 180 tokens.",
      },
      {
        type: "paragraph",
        text: "The first stage is document ingestion. The documents become the input context for the AI workflow.",
      },
      {
        type: "equation",
        text: "t₁ = 8 × 35 × 180 = 50,400 tokens",
      },
      {
        type: "paragraph",
        text: "This means that, before any analysis begins, the workflow has already consumed 50,400 input tokens.",
      },
      {
        type: "paragraph",
        text: "The second stage is sales reasoning and analysis. This is where the system identifies sales trends, compares regional performance, and highlights customer risks.",
      },
      {
        type: "paragraph",
        text: "This is also the most token-intensive stage. Depending on the complexity and depth of the analysis:",
      },
      {
        type: "equation",
        text: "t₂ ∈ [80,000, 220,000] tokens",
      },
      {
        type: "paragraph",
        text: "The final stage generates the sales summary. The output may be short, but it is built on the document ingestion and reasoning that happened before it.",
      },
      {
        type: "equation",
        text: "t₃ ∈ [800, 1,200] tokens",
      },
      {
        type: "paragraph",
        text: "The total token consumption for the complete workflow is:",
      },
      {
        type: "equation",
        text: "T_total = 50,400 + [80,000, 220,000] + [800, 1,200]",
      },
      {
        type: "equation",
        text: "T_total ∈ [131,200, 271,600] tokens",
      },
      {
        type: "paragraph",
        text: "The final sales summary may require only a small number of tokens. However, most token consumption happens in preparing the sales data and conducting the analysis in the background.",
      },
      {
        type: "paragraph",
        text: "This is the point enterprises need to understand.",
      },
      {
        type: "paragraph",
        text: "The important question is not only whether the final output is useful. It is whether the token consumption across every workflow stage is helping the organisation make better sales decisions, identify opportunities, and reduce revenue risk.",
      },
      {
        type: "heading",
        text: "A common analytical structure",
        id: "a-common-analytical-structure",
      },
      {
        type: "paragraph",
        text: "Token planning at each workflow stage affects more than cost. It can influence output quality, risk, and the value created in later stages of the workflow.",
      },
      {
        type: "pull-quote",
        text: "A framework for enterprise workflow tokenomics brings technical, economic, and operational perspectives into one common token-analytical structure.",
      },
      {
        type: "paragraph",
        text: "This means that each workflow stage should be evaluated through three questions:",
      },
      {
        type: "figure-ownership",
        label: "Stage evaluation framework",
        caption: "Each workflow stage should be assessed across these three dimensions.",
        items: [
          {
            title: "Consumption",
            description: "How many tokens does this stage consume?",
          },
          {
            title: "Value generation",
            description: "What value does this stage generate per token?",
          },
          {
            title: "Downstream impact",
            description: "What quality or risk impact does this stage create for the stages that follow?",
          },
        ],
      },
      {
        type: "paragraph",
        text: "In my upcoming blog on tokenomics, I will share how we worked with an enterprise as a forward-deployed team. I will explain how we understood the workflow where they wanted to add an AI system, broke that workflow into multiple stages, and designed tokenomics at each stage.",
      },
      {
        type: "paragraph",
        text: "The focus was not only on technical design. It was on balancing technical, economic, and operational perspectives—and understanding the impact that tokenomics planning had on the overall workflow.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post) return [];
  return posts
    .filter((p) => p.slug !== slug && p.tag === post.tag)
    .slice(0, count);
}

export function getAdjacentPosts(slug: string) {
  const idx = posts.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx < posts.length - 1 ? posts[idx + 1] : null,
  };
}
