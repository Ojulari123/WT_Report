/**
 * The report content. Every string here is the student's own material or is written
 * directly from a source document: the placement letters, the offer letters, the
 * university goal forms and the monthly and weekly reports.
 *
 * Course names and codes were checked against the University of Guelph calendar.
 * Completion of CIS*4150, CIS*4300 and CIS*3090 was confirmed by the student.
 * Coursework connections are retrospective and can include study after a placement.
 */

import type { PlateKey } from '@/lib/plates';

export type GoalState = 'met' | 'partial' | 'unmet';

export interface Goal {
  ref: string;
  title: string;
  state: GoalState;
  target: string;
  outcome: string;
  evidence?: string;
}

export interface EmployerFact {
  label: string;
  value: string;
}

export interface StackItem {
  name: string;
  slug: string;
}

export interface CourseworkItem {
  code: string;
  title: string;
  relation: string;
}

export interface Acknowledgment {
  name: string;
  role: string;
  note: string;
}

export interface Term {
  id: string;
  ordinal: string;
  label: string;
  season: string;
  dates: string;
  datesShort: string;
  role: string;
  location: string;
  /** The story beat. One short clause, shown in the chronology. */
  beat: string;
  isLatest: boolean;
  plate: PlateKey;
  plateAlt: string;
  plateCaption: string;
  project: string;
  employer: {
    name: string;
    sector: string;
    description: string;
    computingRelevance: string;
    facts: EmployerFact[];
  };
  job: {
    overview: string;
    unique: string;
    skills: string[];
    stack: StackItem[];
    coursework: CourseworkItem[];
  };
  goals: Goal[];
  acknowledgments: Acknowledgment[];
}

export interface ReportMeta {
  title: string;
  kind: string;
  span: string;
  course: string;
  institution: string;
  school: string;
  submittedTo: string;
  submissionDate: string;
  confidentiality: string;
}

export const report: ReportMeta = {
  title: 'Four Work Terms in Computing',
  kind: 'Co-op Work Term Portfolio',
  span: '2024 to 2026',
  course: 'COOP',
  institution: 'University of Guelph',
  school: 'School of Computer Science',
  submittedTo: 'Co-op Advisor',
  submissionDate: '10 September 2026',
  confidentiality:
    'All four employers are named here with their permission. At JREN Energy Inc. and Badger Redwood Inc. the work is described rather than shown, because the code belongs to the firm that paid for it.'
};

export interface Student {
  name: string;
  studentId: string;
  email: string;
  program: string;
  year: string;
}

export const student: Student = {
  name: 'Adeoluwa Jason Ojulari',
  studentId: '1234554',
  email: 'aojulari@uoguelph.ca',
  program: 'Bachelor of Computing (Co-op), Minor in Business',
  year: 'Final year'
};

export interface SubmittalLetter {
  date: string;
  address: string[];
  salutation: string;
  body: string[];
  closing: string;
  signatory: string;
  signatoryMeta: string;
}

export const letter: SubmittalLetter = {
  date: '10 September 2026',
  address: [
    'Co-op Advisor',
    'School of Computer Science',
    'University of Guelph',
    'Guelph, Ontario  N1G 2W1'
  ],
  salutation: 'Dear Co-op Advisor,',
  body: [
    'Please accept this portfolio of my four co-op work terms, completed between 2024 and 2026. It documents the software I delivered, the engineering responsibilities I took on and the progress recorded against my learning goals.',
    'Each placement has its own report covering the employer, my role, the application or platform I worked on and the goals established for the term. The technical descriptions connect implementation decisions to the people and business processes they supported.',
    'The cross-term comparison follows recurring goals in coding, problem solving, collaboration and time management. It retains the recorded outcomes, including partial assessments, and examines how my approach changed as I took on more independent work.',
    'Together, these reports trace my development from delivering a customer support application to owning full-stack systems and building AI workflows with explicit approval and verification controls.'
  ],
  closing: 'Sincerely,',
  signatory: 'Adeoluwa Jason Ojulari',
  signatoryMeta: 'Student ID 1234554'
};

export interface MarginNote {
  anchor: string;
  text: string;
}

export interface Introduction {
  lead: string;
  body: string[];
  marginNotes: MarginNote[];
}

export const introduction: Introduction = {
  lead:
    'Over four work terms, I took on progressively greater ownership of software, from a customer support application to a supply chain platform and AI agents handling business requests.',
  body: [
    'Across the four terms, I delivered a protected customer support application at RAA I.T. in summer 2024, conferencing features and website improvements at JREN Energy in winter 2025, a complete supply chain application with financial and operational reporting at Badger Redwood in autumn 2025, and a publishing platform and three AI agents across ten workflows at Value-N-Action Consulting in summer 2026.',
    'My first coding goal focused on turning a planned solution into working code that could pass review. By the final placement, that responsibility included coordinating model outputs with email, calendar and messaging services. The work increasingly required decisions about access, failure handling and how to verify an action before treating it as complete.',
    'Section 5.0 compares the recurring goals across all four placements. Collaboration remains partially met in Work Term 2 because the recorded feedback provides limited evidence of improvement. Time management was assessed as met in Work Term 3 and partially met in Work Term 4, when competing workstreams exposed a further challenge in allocating time around blocked dependencies.'
  ],
  marginNotes: [
    {
      anchor: 'On scope',
      text:
        'Sections 2.0 to 4.0 report one placement at a time, and every term is reported at the same depth.'
    },
    {
      anchor: 'On unmet goals',
      text:
        'Each goal retains its recorded assessment, supported by the evidence available and an explanation of any work still required.'
    }
  ]
};

export interface Interstitial {
  after: 'wt1' | 'wt2' | 'wt3';
  label: string;
  text: string;
}

/* Connective tissue. One term is on screen at a time, so each of these attaches to
   the top of the term it leads into rather than sitting between two chapters. */
export const interstitials: Interstitial[] = [
  {
    after: 'wt1',
    label: 'Carried in from Work Term 1',
    text:
      'At RAA I.T., I built an application end to end, with regular technical reviews that strengthened my implementation decisions. At JREN, I applied that experience within an existing conferencing product and the firm’s public website. I also took responsibility for evaluating a new technology and carrying the selected integration into a live project.'
  },
  {
    after: 'wt2',
    label: 'Carried in from Work Term 2',
    text:
      'At JREN I shipped conferencing features and improved how users found and experienced the public website. At Badger Redwood I took ownership of a complete supply chain application, connecting the data model, reporting and interface. Unit and integration tests on both sides became part of delivering the system.'
  },
  {
    after: 'wt3',
    label: 'Carried in from Work Term 3',
    text:
      'At Badger Redwood I owned a supply chain application end to end. Value-N-Action extended that ownership across a publishing platform and three AI agents. I had to keep ordinary application workflows reliable while defining what the agents could propose and what required the founder’s approval.'
  }
];

export interface ConclusionPoint {
  heading: string;
  body: string;
}

export interface Conclusions {
  lead: string;
  points: ConclusionPoint[];
}

export const conclusions: Conclusions = {
  lead: 'The recurring goals show how my technical responsibilities grew and which working habits still need attention.',
  points: [
    {
      heading: 'Taking greater ownership of the software I delivered',
      body:
        'Coding proficiency appears as a formal goal in Work Terms 1, 2 and 4, with a broader scope each time. At RAA I.T., I delivered an application with authentication, customer records and live support. At JREN, I integrated changes into an existing conferencing product. By Value-N-Action, I was responsible for a full-stack publishing platform and ten AI workflows whose outputs needed to be checked before they triggered business actions. The progression was towards greater responsibility for how the whole system behaved.'
    },
    {
      heading: 'Investigating problems before escalating them',
      body:
        'My Work Term 3 reflection records a more systematic approach to debugging. I began breaking problems into smaller parts and examining possible causes before asking for assistance. That made it easier to distinguish what I understood from what still needed investigation and to bring a more focused question to the team. I carried that approach into the integration and verification work at Value-N-Action.'
    },
    {
      heading: 'Verifying security-sensitive behaviour against a specification',
      body:
        'At Value-N-Action, an incoming messaging request could lead to actions involving a calendar or mailbox. I implemented the provider’s signature verification from its published specification and checked it against thousands of generated cases. The wider pre-deployment suite also exercised workflow code, message routing and email delivery. This work strengthened my ability to turn a documented requirement into an implementation with repeatable evidence that it behaved correctly.'
    },
    {
      heading: 'Prioritising work around blocked dependencies',
      body:
        'Daily priorities and work tracking helped me meet the time-management goal at Badger Redwood. Value-N-Action introduced three concurrent workstreams, including one that remained blocked for about three weeks. I spent too much time checking that dependency while other work could move forward. Weekly reporting made the imbalance visible. Section 5.4 retains the partial assessment because I still need to allocate effort more deliberately when progress depends on someone else.'
    }
  ]
};

export interface AppendixRow {
  term: string;
  focus: string;
}

export interface Appendix {
  title: string;
  note: string;
  rows: AppendixRow[];
}

export const appendix: Appendix = {
  title: 'Professional Log Summary',
  note:
    'Condensed from the monthly and weekly reports submitted during each placement. The full logs are available on request.',
  rows: [
    {
      term: 'Work Term 1',
      focus:
        'Delivered RAA I.T.’s customer support application end to end, with protected customer records, product workflows, searchable support histories and real-time WebSocket chat.'
    },
    {
      term: 'Work Term 2',
      focus:
        'Shipped Chilink features including asynchronous chat recovery, and improved JREN’s website performance and search visibility, increasing organic visits and search rankings.'
    },
    {
      term: 'Work Term 3',
      focus:
        'Independently built and tested a full-stack supply chain application at Badger Redwood, replacing spreadsheet tracking with purchasing, delivery, financial and customer account reporting.'
    },
    {
      term: 'Work Term 4',
      focus:
        'Delivered Value-N-Action’s publishing and client intake platform, and three self-hosted AI agents across ten workflows with approval controls and pre-deployment verification.'
    }
  ]
};

export const terms: Term[] = [
  {
    id: 'wt1',
    ordinal: '01',
    label: 'Work Term 1',
    season: '2024 Summer',
    dates: 'May to September 2024',
    datesShort: 'May to Sep 2024',
    role: 'Software Development & Cybersecurity Intern',
    location: 'Salford, United Kingdom (remote)',
    beat: 'An end-to-end customer support platform with protected records and live messaging.',
    isLatest: false,
    plate: 'term1',
    plateAlt:
      'The Raa i.T. logo. The word Raa in dark grey rounded letters, then a lower-case i in orange and a capital T in red, each followed by a full stop.',
    plateCaption:
      "The RAA I.T. mark. The firm's offices sit at Water's Edge Business Park in Salford.",
    project: 'Customer Management and Support System',
    employer: {
      name: 'RAA I.T.',
      sector: 'IT services and research',
      description:
        'An IT services and research firm based in Salford. The placement itself was hosted by Cyraatek, a sister company of RAA I.T., and the day to day work was set and reviewed by the development team there.',
      computingRelevance:
        'The application brought private customer records, product management and support conversations into the same system. I used bcrypt to store password hashes rather than readable passwords, expiring JWTs to limit how long a sign-in remained valid, and server-side role checks to restrict access to customer data and administrative actions. The database linked each customer to their support history, while WebSockets delivered live messages within those conversations.',
      facts: [
        { label: 'Team and reporting', value: 'Reported to the Head of Development' },
        { label: 'Schedule', value: '35 hours per week, fully remote' },
        { label: 'Check-in cadence', value: 'Weekly, plus an extra meeting in any week that needed one' }
      ]
    },
    job: {
      overview:
        'I developed a customer management and support application end to end with FastAPI, SQLAlchemy and PostgreSQL. It linked customer records, product management and live support, with bcrypt password hashing, expiring JWTs and server-side role checks to restrict customer data access and administrative actions. I consolidated scattered support chats into searchable customer histories with live WebSocket messaging, so administrators could see recurring issues and resume earlier conversations with their context. Product workflows included record creation, updates and image handling, alongside bulk customer operations.',
      unique:
        'This was my first opportunity to take responsibility for an application end to end. Regular reviews with the Head of Development connected implementation choices to their consequences for access control, customer data and support workflows. That feedback helped me develop a more deliberate approach to designing and reviewing software.',
      skills: [
        'REST API design',
        'Relational data modelling',
        'Password hashing, JWT sessions and role-based access control',
        'Real-time messaging over WebSockets',
        'Applying code-review feedback'
      ],
      stack: [
        { name: 'FastAPI', slug: 'fastapi' },
        { name: 'Python', slug: 'python' },
        { name: 'SQLAlchemy', slug: 'sqlalchemy' },
        { name: 'PostgreSQL', slug: 'postgresql' }
      ],
      coursework: [
        {
          code: 'CIS*2430',
          title: 'Object Oriented Programming',
          relation:
            'Object-oriented modelling helped me represent customers and products in code and define their relationships. SQLAlchemy connected those representations to records stored in the database.'
        },
        {
          code: 'CIS*3210',
          title: 'Computer Networks',
          relation:
            'WebSockets kept a connection open so support messages could arrive immediately. The application’s API handled requests such as retrieving customer records, connecting network concepts to both live messaging and access to stored information.'
        }
      ]
    },
    goals: [
      {
        ref: '4.1',
        title: 'Improve the technical aspect of writing code',
        state: 'met',
        target:
          'Develop confidence translating a planned solution into working code. I planned to use supervisor-led code reviews and open-source contributions for practice, with progress demonstrated by code that passed review and met the project requirements on time.',
        outcome:
          'Regular code reviews and open-source contributions gave me practice turning proposed solutions into implementations. My code increasingly met project requirements and passed review, and my supervisor’s feedback supported the improvement recorded for this goal.',
        evidence: 'Weekly check-ins with the Head of Development, plus an extra meeting in any week that needed one.'
      },
      {
        ref: '4.2',
        title: 'Think further outside the box, and learn more libraries and functions',
        state: 'met',
        target:
          'Improve my capacity to think outside the box while solving problems, and learn more about the various libraries and functions available to me.',
        outcome:
          'Experimenting with tools, libraries and alternative approaches broadened the solutions I could consider when a problem was unfamiliar. I became more comfortable evaluating an approach and adapting it to the task.'
      },
      {
        ref: '4.3',
        title: 'Improve my teamwork skills in an office setting',
        state: 'met',
        target:
          'Collaborate effectively with colleagues, communicate clearly and contribute positively to the team.',
        outcome:
          'Participating in team meetings and discussing my work with colleagues and my supervisor helped me communicate more clearly and contribute more effectively. The recorded feedback supported a met assessment.'
      }
    ],
    acknowledgments: [
      {
        name: 'Solomon Adeleke',
        role: 'Head of Development, direct supervisor',
        note:
          'Provided close technical guidance during my first placement, explained the reasoning behind code-review feedback and continued to support my development after the term.'
      },
      {
        name: 'Mr. Akin',
        role: 'Owner, RAA I.T. and Cyraatek',
        note:
          'Supported the placement and created an environment where I could ask questions, discuss implementation choices and learn from the development team.'
      }
    ]
  },
  {
    id: 'wt2',
    ordinal: '02',
    label: 'Work Term 2',
    season: '2025 Winter',
    dates: 'January to May 2025',
    datesShort: 'Jan to May 2025',
    role: 'Software Development Intern',
    location: 'Calgary, Alberta (remote)',
    beat: 'Conferencing features that restored missed messages, alongside improvements to website reach and performance.',
    isLatest: false,
    plate: 'term2',
    plateAlt:
      'The Jren Energy letterhead mark. The words Jren Energy in blue, a thin grey rule under them, and the line Value Added Services in grey below that.',
    plateCaption:
      "The JREN Energy Inc. mark. Chilink, the firm's in-house conferencing product, carries a name apart from the company's own.",
    project: 'Chilink, the conferencing application, and the public website',
    employer: {
      name: 'JREN Energy Inc.',
      sector: 'Energy services',
      description:
        'An energy services firm in Calgary, which describes what it offers as Value Added Services. Its software includes the public-facing website and Chilink, the conferencing application it runs in-house.',
      computingRelevance:
        'JREN’s software supported both its public presence and live conferencing. I worked across the React interface, API calls, database integration and website hosting. In Chilink, asynchronous calls retrieved messages missed during a dropped connection so users could resume the conversation without duplicates. Website performance, browser compatibility and search visibility affected how prospective clients found and used the company’s services.',
      facts: [
        { label: 'Reporting', value: 'Reported to the Director' },
        { label: 'Arrangement', value: 'Remote, with the final week on site in Calgary' },
        { label: 'How the firm describes itself', value: 'Value Added Services' }
      ]
    },
    job: {
      overview:
        'I developed features for Chilink, JREN’s live conferencing application, working with its React front end and MariaDB integration. One example was chat recovery using asynchronous calls, allowing users who lost connection to retrieve missed messages and resume conversations without duplicates. I also improved performance and cross-browser behaviour on the public website and optimized consulting pages for search engines and AI-powered search. These changes increased organic visits and helped the company’s site rank higher. Working with a distributed team, I contributed to sprint planning, code reviews and application releases.',
      unique:
        'The conferencing work made the effect of an implementation decision visible to users. Recovering a dropped connection needed to restore missed messages and allow the conversation to continue without duplicates. I also took responsibility for evaluating a new tool and integrating it into a live project, carrying the decision through implementation and review.',
      skills: [
        'Front-end feature development',
        'Web performance and cross-browser work',
        'Asynchronous JavaScript',
        'Web hosting administration',
        'Agile collaboration on a distributed team'
      ],
      stack: [
        { name: 'React', slug: 'react' },
        { name: 'JavaScript', slug: 'javascript' },
        { name: 'MariaDB', slug: 'mariadb' },
        { name: 'Git', slug: 'git' },
        { name: 'cPanel', slug: '' }
      ],
      coursework: [
        {
          code: 'CIS*4300',
          title: 'Human Computer Interaction',
          relation:
            'Connects interface design and evaluation to Chilink’s chat-recovery experience and the website’s cross-browser behaviour, especially whether users can resume a conversation and find the information they need.'
        },
        {
          code: 'CIS*3110',
          title: 'Operating Systems',
          relation:
            'Hosting administration through cPanel connected the website to the processes, file permissions and services required to keep an application available.'
        }
      ]
    },
    goals: [
      {
        ref: '4.1',
        title: 'Continuously improve my proficiency in developing code',
        state: 'met',
        target:
          'Keep improving how I write code, through review with my technical supervisor and by contributing to live projects rather than practice ones.',
        outcome:
          'Code review with my technical supervisor and contributions to live projects strengthened my ability to implement and refine working software. Applying the feedback across several tasks helped me make more consistent implementation decisions.'
      },
      {
        ref: '4.2',
        title: 'Enhance my collaboration skills in a cross-functional team',
        state: 'partial',
        target:
          'Take part in team meetings, code reviews and brainstorming sessions, and look for confirmation in the feedback from coworkers and supervisors.',
        outcome:
          'I contributed to meetings, code reviews and brainstorming with the team. Some feedback from coworkers and supervisors indicated improvement, but the reflection provided limited evidence of consistent progress across the term. The assessment therefore remains partially met.',
        evidence:
          'The original reflection describes feedback as only somewhat confirming improvement, so the evidence supports the recorded partial assessment.'
      },
      {
        ref: '4.3',
        title: 'Explore new technology that could benefit JREN',
        state: 'met',
        target:
          'Research tools and frameworks that could help the firm, and integrate at least one new tool or technology into a project.',
        outcome:
          'I evaluated tools and frameworks against JREN’s software needs and integrated a selected tool into a live project. The implementation improved the project’s performance and completed the goal of carrying an evaluation through to practical use.'
      }
    ],
    acknowledgments: [
      {
        name: 'The JREN Energy team',
        role: 'Colleagues and supervisors',
        note:
          'The team supported my work through technical discussions, code reviews and collaboration across a distributed working environment.'
      }
    ]
  },
  {
    id: 'wt3',
    ordinal: '03',
    label: 'Work Term 3',
    season: '2025 Fall',
    dates: 'September to December 2025',
    datesShort: 'Sep to Dec 2025',
    role: 'Application Developer Intern',
    location: 'Mississauga, Ontario (remote)',
    beat: 'Replacing spreadsheet tracking with a full-stack supply chain and financial reporting application.',
    isLatest: false,
    plate: 'term3',
    plateAlt:
      'The Badger Redwood logo. A tall pale orange redwood tree beside the words Badger Redwood, with Badger in bold navy and Redwood in a lighter navy.',
    plateCaption:
      'The Badger Redwood Inc. mark, with a redwood standing beside the name. Offer letters here are signed by a Partner for Supply Chain Technology Products, so the firm organises itself around product lines rather than projects.',
    project: 'Supply chain management application',
    employer: {
      name: 'Badger Redwood Inc.',
      sector: 'Supply chain technology',
      description:
        'A supply chain technology firm in Mississauga. The product I worked on is a supply chain management application used by clients of the firm.',
      computingRelevance:
        'Replacing spreadsheets meant bringing financial, supplier and customer records into a system that supported day-to-day decisions. I structured the stored data and wrote Python reporting logic, then presented the results through React and TypeScript dashboards for budgets, deliveries and outstanding balances. Unit tests checked individual functions, while integration tests checked how the interface and backend worked together, helping protect the accuracy of the information clients relied on.',
      facts: [
        { label: 'Reporting', value: 'Reported to the Products Technology Lead' },
        { label: 'Schedule', value: '40 hours per week, fully remote' },
        { label: 'Term', value: 'Four months, September to December 2025' }
      ]
    },
    job: {
      overview:
        'I independently designed, built and tested a full-stack supply chain management application using React, TypeScript and Python. It replaced manual spreadsheet tracking with a view of purchases, deliveries and cash flows. Reporting dashboards brought financial, supplier and customer records together so teams could compare spending against fiscal budgets, trace delivery delays and plan purchases. Customer account reporting showed payments received and outstanding balances, helping finance prioritize collections and see how much the business was projected to receive. I maintained unit and integration tests across both sides of the application and worked through Agile sprints and remote standups with a distributed team.',
      unique:
        'Owning the application end to end meant deciding how information was stored, how reports calculated their figures and how clients used the results. A dashboard had to help someone compare actual spending with a budget or trace an outstanding payment. I tested both the reporting logic and the interface so changes could be checked before clients relied on them.',
      skills: [
        'End-to-end application development',
        'Financial and operational reporting dashboards',
        'Unit and integration testing',
        'Systematic debugging',
        'Code review and documentation'
      ],
      stack: [
        { name: 'React', slug: 'react' },
        { name: 'TypeScript', slug: 'typescript' },
        { name: 'Python', slug: 'python' },
        { name: 'Git', slug: 'git' }
      ],
      coursework: [
        {
          code: 'CIS*4150',
          title: 'Software Reliability and Testing',
          relation:
            'Provides a systematic basis for test design and regression checks across the application, including how changes to reporting logic affect the data shown in the dashboards.'
        },
        {
          code: 'CIS*4300',
          title: 'Human Computer Interaction',
          relation:
            'Connects dashboard design to the decisions clients need to make, such as comparing spending with budgets, tracing delayed deliveries and finding outstanding balances.'
        }
      ]
    },
    goals: [
      {
        ref: '4.1',
        title: 'Develop stronger problem-solving skills through complex debugging and integration',
        state: 'met',
        target:
          'Take on the harder debugging and integration work rather than routing around it, and work each problem through before escalating it.',
        outcome:
          'More demanding debugging and integration work helped me develop a systematic approach to unfamiliar problems. I began breaking each issue into smaller parts and examining possible causes before escalating it, bringing a clearer account of the problem when I needed assistance.'
      },
      {
        ref: '4.2',
        title: 'Work on time management by balancing multiple tasks and meeting deadlines',
        state: 'met',
        target:
          'Balance multiple project tasks, set daily priorities and meet deadlines consistently while allowing time to review the work.',
        outcome:
          'Setting daily priorities and tracking work more consistently helped me meet deadlines while allowing time to review the quality of what I delivered. This approach supported a met assessment during the term.'
      },
      {
        ref: '4.3',
        title: 'Improve my technological skills with version control, documentation and integration frameworks',
        state: 'met',
        target:
          'Become more proficient with the team’s version control, documentation practices and integration tools through regular use in project work.',
        outcome:
          'Regular use of version control improved my understanding of how changes were tracked and reviewed. More deliberate documentation also helped me record implementation decisions and explain my work to others.'
      }
    ],
    acknowledgments: [
      {
        name: 'The Badger Redwood team',
        role: 'Colleagues and supervisors',
        note:
          'The team supported the application’s development through shared planning, review and discussion of the client workflows it needed to serve.'
      }
    ]
  },
  {
    id: 'wt4',
    ordinal: '04',
    label: 'Work Term 4',
    season: '2026 Summer',
    dates: '18 May to 6 September 2026',
    datesShort: 'May to Sep 2026',
    role: 'AI Infrastructure & Software Engineering Intern',
    location: 'Toronto, Ontario (remote)',
    beat: 'Three self-hosted AI agents coordinating scheduling, research and social drafts across ten workflows.',
    isLatest: true,
    plate: 'term4',
    plateAlt:
      'The Value-N-Action Consulting logo. A navy V, N and A monogram overlapping a globe, with the words VALUE-N-ACTION above the word CONSULTING beneath it.',
    plateCaption:
      'The Value-N-Action Consulting mark. Its monogram overlaps a globe, a shape that suits a practice already carried out in both English and French.',
    project: 'The company website, and an AI agent platform',
    employer: {
      name: 'Value-N-Action Consulting',
      sector: 'Innovation and management consulting',
      description:
        'A boutique consulting firm specialising in innovation and value creation, helping clients advance projects towards successful commercialisation and bridging science and business. Clients are served in both English and French.',
      computingRelevance:
        'Building the agents meant connecting language models to the services the founder used every day, including email, calendars and messaging. I implemented rules for when an agent could act, when it needed approval and how to keep the person informed. Error handling identified the email or task that failed and prepared a clear notification, while the remaining requests continued. The workflow checked whether an email had actually been sent before marking it complete, giving the founder a reliable view of what was finished and what needed follow-up. This combined AI integration with access control, software testing and recovery across services.',
      facts: [
        { label: 'Reporting', value: 'Reported to the direct supervisor and the Founder and Innovation Principal' },
        { label: 'Term', value: '16 weeks, 40 hours per week' }
      ]
    },
    job: {
      overview:
        'I automated meeting coordination, research and social drafting with three self-hosted AI agents across ten n8n workflows. The platform gave the founder a central place to act on requests from multiple inboxes and approve outgoing work. Its scheduler checked calendar availability and proposed meeting times, the researcher produced sourced answers and saved selected findings to Drive, and the marketing agent prepared social drafts for review. I also delivered the firm’s full-stack publishing and client intake platform, with one dashboard for multilingual content, the project portfolio and consulting inquiries. Before deployment, I built a test suite that ran actual workflow code, checked message routing and email delivery, and verified webhook signatures against thousands of generated cases.',
      unique:
        'I separated model-generated suggestions from the rules that controlled permission and delivery. The founder’s edited text passed through unchanged, and actions requiring approval stayed under her control. Incoming messaging requests also needed verified signatures before they could reach those workflows. I implemented that check from the provider’s specification and verified it against thousands of generated cases.',
      skills: [
        'Systems integration across many services at once',
        'Security-conscious backend work',
        'Full-stack API design',
        'Keeping a system running when a service it depends on fails',
        'Designing AI workflows with plain rules around the model'
      ],
      stack: [
        { name: 'TypeScript', slug: 'typescript' },
        { name: 'Python', slug: 'python' },
        { name: 'React', slug: 'react' },
        { name: 'FastAPI', slug: 'fastapi' },
        { name: 'n8n', slug: 'n8n' },
        { name: 'PostgreSQL', slug: 'postgresql' },
        { name: 'Docker', slug: 'docker' },
        { name: 'Anthropic Claude', slug: 'anthropic' },
        /* Simple Icons carries no twilio slug, so the CDN 404s on it. Left empty, as
           cPanel is in Work Term 2, which renders the pill as text only. */
        { name: 'Twilio', slug: '' },
        { name: 'Vercel', slug: 'vercel' }
      ],
      coursework: [
        {
          code: 'CIS*4150',
          title: 'Software Reliability and Testing',
          relation:
            'Connects systematic test design to the pre-deployment suite I built for workflow behaviour, message routing, email delivery and webhook verification. It also helps me evaluate how the agents handle failed or unexpected inputs.'
        },
        {
          code: 'CIS*2750',
          title: 'Software Systems Development and Integration',
          relation:
            'The agent workflows brought mailboxes, calendar availability, saved conversation context and messaging together with model-generated responses. Each service introduced its own inputs, failure cases and confirmation requirements.'
        },
        {
          code: 'CIS*4300',
          title: 'Human Computer Interaction',
          relation:
            'Provides methods for evaluating how people use the assistants, including whether proposed actions, approval requests and failure messages make the next step clear to the founder.'
        }
      ]
    },
    goals: [
      {
        ref: '4.1',
        title: 'Continuously improve my proficiency in writing code and become more comfortable with AI models',
        state: 'met',
        target:
          'Carry the coding goal forward from the earlier terms, and extend it to working with AI models directly rather than through tooling that hides them.',
        outcome:
          'Building three agents required me to write the instructions sent to the AI models and handle their responses in a format the workflows could check and use. I became more deliberate about what an agent could propose, which actions required approval and how to verify the result. Delivering the publishing platform alongside the agents extended that work across the user interface and backend services. I made clear progress while identifying responses to unclear or incomplete requests as an area for further testing and refinement.',
        evidence:
          'Ten workflows across three agents. The company website and its admin console are both live.'
      },
      {
        ref: '4.2',
        title: 'Build confidence in solving complex technical problems through hands-on debugging',
        state: 'met',
        target:
          'Take on problems where the answer is not available to look up, and work them out by debugging and reading specifications rather than by substituting a library.',
        outcome:
          'A central challenge was checking that incoming messaging requests genuinely came from the provider before they could trigger calendar or email actions. I implemented its signature check from the published specification and tested it against thousands of generated cases. I also handled integration problems such as splitting long replies without breaking their links. Working through these cases strengthened my ability to turn a requirement into working code and repeatable tests that checked its behaviour.'
      },
      {
        ref: '4.3',
        title: 'Further work on time management by balancing multiple project tasks and meeting deadlines',
        state: 'partial',
        target:
          'Continue the Work Term 3 goal of balancing project tasks and meeting deadlines, now across several concurrent projects.',
        outcome:
          'The goal carried forward because balancing work became more demanding across the publishing platform, agent workflows and a third client workstream. For about three weeks, that third workstream depended on a plan and email address outside my control. I spent too much time checking its status while other tasks could have progressed. Weekly reporting helped me recognise the imbalance, and the work was delivered, but my allocation of effort around external dependencies still needed improvement. The goal remains partially met.'
      }
    ],
    acknowledgments: [
      {
        name: 'Mr. Ochuba and Dr Nadia Al-Banna',
        role: 'Direct supervisor, and Founder and Innovation Principal',
        note:
          'Their accessibility and feedback made it easier to raise technical problems and dependencies early, clarify priorities and work through difficult integration decisions.'
      }
    ]
  }
];

export interface ThreadCell {
  termId: string;
  state: GoalState | 'na';
  note: string;
}

export interface GoalThread {
  ref: string;
  title: string;
  cells: ThreadCell[];
  arc: string;
}

/** Table 5.1. The cross-term comparison, and the argument of the portfolio. */
export const threads: GoalThread[] = [
  {
    ref: '5.1',
    title: 'From planned solutions to reviewed implementations',
    cells: [
      {
        termId: 'wt1',
        state: 'met',
        note: 'Developing the ability to translate a planned solution into code that met requirements and passed review.'
      },
      { termId: 'wt2', state: 'met', note: 'Applying supervisor feedback while contributing reviewed code to live projects.' },
      { termId: 'wt3', state: 'na', note: 'Not set as a goal this term.' },
      { termId: 'wt4', state: 'met', note: 'Extending implementation skills to model requests, structured outputs and controlled agent workflows.' }
    ],
    arc:
      'Coding proficiency was assessed as met in each term where it was set. Its scope expanded from implementing reviewed application code to integrating model outputs with services and explicit workflow controls.'
  },
  {
    ref: '5.2',
    title: 'Problem solving and debugging',
    cells: [
      {
        termId: 'wt1',
        state: 'met',
        note: 'Broadening the approaches, libraries and functions available when solving an unfamiliar problem.'
      },
      { termId: 'wt2', state: 'na', note: 'Not set as a goal this term.' },
      {
        termId: 'wt3',
        state: 'met',
        note: 'Breaking debugging and integration problems into smaller parts and examining possible causes before escalating.'
      },
      {
        termId: 'wt4',
        state: 'met',
        note: 'Implementing and verifying a messaging-provider signature check from its published specification.'
      }
    ],
    arc:
      'The evidence becomes more specific across the terms, progressing from exploring alternative approaches to systematic debugging and specification-based verification.'
  },
  {
    ref: '5.3',
    title: 'Teamwork and collaboration',
    cells: [
      { termId: 'wt1', state: 'met', note: 'Improved communication and contribution through team meetings and supervisor feedback.' },
      { termId: 'wt2', state: 'partial', note: 'Participation increased, while the recorded feedback provided limited evidence of consistent improvement.' },
      { termId: 'wt3', state: 'na', note: 'Not set as a goal this term.' },
      { termId: 'wt4', state: 'na', note: 'Not set as a goal this term.' }
    ],
    arc:
      'Collaboration was assessed as met in Work Term 1 and partially met in Work Term 2. The latter reflects the limited evidence in my recorded feedback. It was not set as a formal goal in the later terms.'
  },
  {
    ref: '5.4',
    title: 'Time management and personal organisation',
    cells: [
      { termId: 'wt1', state: 'na', note: 'Not set as a goal this term.' },
      { termId: 'wt2', state: 'na', note: 'Not set as a goal this term.' },
      {
        termId: 'wt3',
        state: 'met',
        note: 'Daily priorities and more consistent work tracking supported delivery against deadlines.'
      },
      {
        termId: 'wt4',
        state: 'partial',
        note: 'Three concurrent workstreams exposed difficulty reallocating effort during a dependency blocked for about three weeks.'
      }
    ],
    arc:
      'The goal was met in Work Term 3 and reassessed as partially met in Work Term 4. The later placement introduced competing workstreams and blocked dependencies that required more deliberate prioritisation.'
  }
];

export const stateLabel: Record<GoalState | 'na', string> = {
  met: 'Met',
  partial: 'Partially met',
  unmet: 'Unmet',
  na: 'Not applicable'
};

export interface ContentsRow {
  ref: string;
  title: string;
  anchor: string;
  front: boolean;
}

export const contents: ContentsRow[] = [
  { ref: '', title: 'Letter of Submittal', anchor: 'letter', front: true },
  { ref: '1.0', title: 'Introduction', anchor: 'sec-1', front: false },
  { ref: 'A', title: 'Exhibit A. Work Term Chronology', anchor: 'exhibit-a', front: true },
  { ref: '2.0', title: 'Employer Information', anchor: 'sec-2', front: false },
  { ref: '3.0', title: 'Role and Project', anchor: 'sec-3', front: false },
  { ref: '4.0', title: 'Goals', anchor: 'sec-4', front: false },
  { ref: '5.0', title: 'Goal Progression Across Four Terms', anchor: 'sec-5', front: false },
  { ref: '6.0', title: 'Conclusions', anchor: 'sec-6', front: false },
  { ref: '7.0', title: 'Acknowledgments', anchor: 'sec-7', front: false },
  { ref: 'App. A', title: 'Professional Log Summary', anchor: 'appendix-a', front: true }
];

export interface FigureRow {
  ref: string;
  title: string;
  anchor: string;
}

export const figures: FigureRow[] = [
  { ref: 'Exhibit A', title: 'Work term chronology', anchor: 'exhibit-a' },
  { ref: 'Plate', title: 'One employer mark per placement, with the selected term', anchor: 'sec-2' },
  {
    ref: 'Figure 3.1',
    title: 'Inbound channels, the session router and the three agents of the Work Term 4 platform',
    anchor: 'figure-3-1'
  },
  { ref: 'Table 5.1', title: 'Goal state by work term', anchor: 'table-5-1' }
];
