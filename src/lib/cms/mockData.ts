import { NewsArticle, Event, Program, DocumentResource, LeadershipProfile } from "./types";

export const MOCK_LEADERSHIP: LeadershipProfile[] = [
  {
    id: "l1",
    name: "Dr. Helen Adeniyi Aderibigbe",
    slug: "helen-aderibigbe",
    position: "Honorable Commissioner",
    bio: "Dr. Helen Adeniyi Aderibigbe is a distinguished academic, policy advisor, and technology champion appointed by Governor Ahmed Usman Ododo to lead the newly established Kogi State Ministry of Innovation, Science and Technology. With over two decades of experience in STEM education and administrative management, she is spearheading the digital transformation, local incubator development, and tech-driven partnership frameworks across Kogi State.",
    photo: "/images/leadership/commissioner.jpg",
    email: "commissioner@misti.kogistate.gov.ng",
    tier: "political",
    socialLinks: {
      linkedin: "https://linkedin.com/in/helen-aderibigbe",
      twitter: "https://twitter.com/helen_aderibigbe"
    },
    order: 1
  },
  {
    id: "l2",
    name: "Engr. Emmanuel Sunday Oloruntoba",
    slug: "emmanuel-oloruntoba",
    position: "Permanent Secretary",
    bio: "Engr. Emmanuel Sunday Oloruntoba is a veteran civil servant and registered engineer who oversees the administrative and operational structure of the Ministry, coordinating civil service compliance and physical facility management.",
    photo: "/images/leadership/permsec.jpg",
    email: "permsec@misti.kogistate.gov.ng",
    tier: "senior-management",
    order: 2
  },
  {
    id: "l3",
    name: "Mrs. Fatima Bello Yusuf",
    slug: "fatima-yusuf",
    position: "Director of Innovation & Digital Literacy",
    bio: "Mrs. Fatima Bello Yusuf oversees state-wide digital literacy programs, school computer distribution networks, and the startup incubator support framework.",
    photo: "/images/leadership/dir-innovation.jpg",
    tier: "senior-management",
    order: 3
  }
];

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: "n1",
    title: "Kogi State and NASRDA Partner on Space-Based Agri-Tech & Security Solutions",
    slug: "kogi-nasrda-space-partnership",
    summary: "The Ministry of Innovation, Science and Technology establishes a strategic collaboration with the National Space Research and Development Agency (NASRDA) to leverage satellite imagery.",
    content: `Lokoja, Kogi State — The Kogi State Ministry of Innovation, Science and Technology has announced a groundbreaking partnership with the National Space Research and Development Agency (NASRDA) to deploy advanced satellite research for state planning, agriculture, and security.

Under the direction of the Honorable Commissioner, Dr. Helen Adeniyi Aderibigbe, this partnership will grant Kogi State planners real-time access to high-resolution geospatial datasets. These datasets will be used to monitor vegetation health, map soil moisture profiles, predict crop yields, and track water resources in real time.

"Space science is not a luxury; it is a foundational tool for modern governance and economic development," Dr. Aderibigbe remarked during the signing ceremony at the State Secretariat in Lokoja. "Through this NASRDA collaboration, we are equipping our agricultural extension officers and security agencies with advanced geospatial intelligence, ensuring that our policies are driven by precise data rather than estimates."

The partnership also includes provisions for capacity building, with NASRDA scientists conducting training workshops for local researchers, university graduates, and IT staff from the ministry on spatial data analysis and satellite image processing.`,
    featuredImage: "/images/news/nasrda-partnership.jpg",
    category: "Science & Partnerships",
    tags: ["NASRDA", "Space Tech", "Agriculture", "Strategic Plan"],
    author: "Mrs. Fatima Bello Yusuf",
    publishedAt: "2026-05-20T10:00:00Z",
    status: "published"
  },
  {
    id: "n2",
    title: "AI and Security Lecture: Equipping Next-Gen Leaders at NISS",
    slug: "ai-and-security-lecture-niss",
    summary: "Dr. Helen Adeniyi Aderibigbe delivers key lecture at the National Institute for Security Studies (NISS) on the critical intersection of artificial intelligence and national security frameworks.",
    content: `Abuja, Nigeria — The Honorable Commissioner of Kogi State Ministry of Innovation, Science and Technology, Dr. Helen Adeniyi Aderibigbe, delivered a seminal guest lecture at the National Institute for Security Studies (NISS). The lecture, titled "Artificial Intelligence and National Security: Navigating Vulnerabilities and Opportunities in Sub-Saharan Africa," was attended by senior military officials, security directors, and policy developers from across Africa.

During her address, Dr. Aderibigbe highlighted both the defensive capabilities of AI—including automated threat detection, border surveillance, and financial fraud mitigation—and the associated risks, such as deepfakes, cybersecurity breaches, and state-sponsored disinformation campaigns.

"In the contemporary landscape, national sovereignty is closely linked to digital sovereignty," Dr. Aderibigbe argued. "We must build robust, localized cybersecurity frameworks that protect critical government data infrastructure while responsibly deploying AI to anticipate and resolve security threats."

The presentation was highly praised by the directorate of NISS, who expressed support for collaborative training programs between the Institute and Kogi State's upcoming Innovation Hub.`,
    featuredImage: "/images/news/niss-lecture.jpg",
    category: "Events & Lectures",
    tags: ["AI", "Cybersecurity", "NISS", "Public Lecture"],
    author: "Dr. Helen Adeniyi Aderibigbe",
    publishedAt: "2026-04-15T14:30:00Z",
    status: "published"
  },
  {
    id: "n3",
    title: "Kogi MIST Launches Digital Literacy and Coding Bootcamps for Secondary Schools",
    slug: "digital-literacy-coding-bootcamps",
    summary: "A new initiative aiming to train over 5,000 secondary school students in foundational computer literacy, web design, and computational thinking across the three senatorial districts.",
    content: `Kabba, Kogi State — In alignment with the Kogi State Development Plan 2024–2056, the Ministry of Innovation, Science and Technology has commenced its annual Digital Literacy and Coding Bootcamp. The inaugural pilot program kicked off in Kabba, targeting public secondary school students.

The program provides hand-on training in HTML, CSS, JavaScript, and computational logic. Students also learn keyboard proficiency, safe internet navigation, and productivity software tools.

"We want our students to transition from mere consumers of technology to active creators of digital tools," stated Permanent Secretary Engr. Emmanuel Sunday Oloruntoba. "By introducing coding early, we are laying the groundwork for a highly skilled, tech-driven workforce that will sustain Kogi State's economy for decades."

The ministry has equipped mobile computer labs to visit rural schools, ensuring that students outside the urban centers of Lokoja, Okene, and Anyigba have access to high-quality technology education.`,
    featuredImage: "/images/news/coding-bootcamp.jpg",
    category: "Education & Literacy",
    tags: ["Coding", "Youth", "Digital Literacy", "Kabba"],
    author: "Mrs. Fatima Bello Yusuf",
    publishedAt: "2026-05-02T09:00:00Z",
    status: "published"
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: "e1",
    title: "Kogi State Annual Hackathon & Tech Summit 2026",
    slug: "kogi-tech-summit-2026",
    description: "Join developers, startup founders, and innovators from across Kogi State for a 3-day hackathon focused on solving local challenges in agriculture, logistics, and public services.",
    startDate: "2026-07-15T09:00:00Z",
    endDate: "2026-07-17T18:00:00Z",
    location: "Kogi State University ICT Center, Anyigba",
    featuredImage: "/images/events/tech-summit.jpg",
    registrationUrl: "/innovation-hub/programs/hackathon-registration",
    status: "upcoming"
  },
  {
    id: "e2",
    title: "AI Awareness & Cybersecurity Public Seminar",
    slug: "ai-cybersecurity-seminar-lokoja",
    description: "A public awareness seminar for civil servants, business owners, and students on cybersecurity hygiene, identity protection, and the uses of generative AI tools.",
    startDate: "2026-06-25T10:00:00Z",
    endDate: "2026-06-25T15:00:00Z",
    location: "Glass House, State Secretariat Complex, Lokoja",
    featuredImage: "/images/events/seminar.jpg",
    registrationUrl: "/contact",
    status: "upcoming"
  }
];

export const MOCK_PROGRAMS: Program[] = [
  {
    id: "p1",
    title: "Kogi Innovate Startup Incubator Program",
    slug: "kogi-innovate-incubator",
    overview: "A 6-month intensive incubation program for early-stage technology startups in Kogi State, providing mentorship, co-working spaces, and seed funding opportunities.",
    objectives: "To nurture local tech startups, reduce entrepreneurial failure rates, and foster employment creation through structured mentorship and operational resources.",
    eligibility: "Kogi State residents with a working prototype or a highly viable business concept in software, green tech, agritech, or fintech.",
    benefits: "Complimentary high-speed co-working space access in Lokoja or Anyigba, seed funding grants up to NGN 2,000,000, and weekly training sessions with seasoned industry experts.",
    applicationUrl: "/innovation-hub/programs/apply",
    featuredImage: "/images/programs/incubator.jpg",
    status: "active"
  },
  {
    id: "p2",
    title: "Confluence STEM Research Grant 2026",
    slug: "confluence-stem-grant",
    overview: "A government-funded research grant supporting scientific research and development collaborations between universities and industrial sectors.",
    objectives: "To stimulate local R&D, commercialize innovations, and solve challenges critical to Kogi State's agricultural and mineral resources.",
    eligibility: "Joint research teams comprising at least one academic faculty member from a Kogi State tertiary institution and a corporate partner.",
    benefits: "Direct research funding of up to NGN 5,000,000, publication sponsorship, and access to state laboratory facilities.",
    applicationUrl: "/science-research/grants/apply",
    featuredImage: "/images/programs/stem-grant.jpg",
    status: "active"
  }
];

export const MOCK_RESOURCES: DocumentResource[] = [
  {
    id: "d1",
    title: "Kogi State Science & Technology Strategic Policy 2024–2030",
    slug: "kogi-scitech-strategic-policy",
    description: "The official masterplan detailing the development goals, infrastructural priorities, and digital literacy frameworks to guide Kogi State's innovation sectors.",
    fileUrl: "/docs/kogi-scitech-policy-2024-2030.pdf",
    type: "policy",
    publishedAt: "2024-03-10",
    featured: true
  },
  {
    id: "d2",
    title: "Ministry of Innovation, Science & Tech Annual Budget Report 2026",
    slug: "ministry-annual-budget-2026",
    description: "Detailed budget breakdown showing resource allocation for public computer labs, school literacy bootcamps, and research grant sponsorships.",
    fileUrl: "/docs/mist-budget-2026.pdf",
    type: "budget",
    publishedAt: "2026-01-15",
    featured: true
  },
  {
    id: "d3",
    title: "Kogi Innovate Incubator Cohort 3 Application Guide",
    slug: "incubator-cohort-3-application-guide",
    description: "Detailed PDF document explaining application requirements, milestones, selection criteria, and FAQs for startup founders.",
    fileUrl: "/docs/incubator-cohort-3-guide.pdf",
    type: "form",
    publishedAt: "2026-05-10",
    featured: false
  }
];
