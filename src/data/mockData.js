// Study Trade Data Store & Initial Mock Data

export const EDUCATION_LEVELS = [
  { id: 'all', label: 'All Levels' },
  { id: 'school', label: '🎒 School (Class 9–12)' },
  { id: 'college', label: '🎓 College (Higher Ed)' },
  { id: 'competitive', label: '🏆 Competitive Exams (JEE, NEET, GATE, UPSC)' }
];

export const STREAMS_DATA = [
  { id: 'all', label: 'All Streams' },
  { id: 'science-pcm', label: '🔬 Science (PCM)' },
  { id: 'science-pcb', label: '🧬 Science (PCB / Bio)' },
  { id: 'commerce', label: '📊 Commerce & Finance' },
  { id: 'humanities', label: '🎨 Arts & Humanities' },
  { id: 'cs-it', label: '💻 Computer Science & IT' },
  { id: 'medical', label: '🩺 Medical & Pharmacy' },
  { id: 'core-engg', label: '⚙️ Core Engineering' },
  { id: 'competitive-jee', label: '🎯 JEE Main & Advanced' },
  { id: 'competitive-neet', label: '🩺 NEET-UG Medical' },
  { id: 'competitive-gate', label: '💻 GATE CS & Engineering' },
  { id: 'competitive-upsc', label: '🏛️ UPSC Civil Services' },
  { id: 'competitive-cuet', label: '🎓 CUET-UG & PG' },
  { id: 'competitive-ca', label: '📊 CA / CS Exams' }
];


export const INSTITUTIONS_DATA = [
  // School Institutions
  {
    id: 'dps-delhi',
    name: 'Delhi Public School (DPS)',
    type: 'school',
    location: 'R.K. Puram, New Delhi',
    courses: [
      {
        code: 'class-12',
        name: 'Class 12 CBSE',
        semesters: [
          { sem: '12-pcm', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'] },
          { sem: '12-pcb', subjects: ['Physics', 'Chemistry', 'Biology', 'English Core'] },
          { sem: '12-commerce', subjects: ['Accountancy', 'Economics', 'Business Studies', 'Maths'] },
          { sem: '12-humanities', subjects: ['History', 'Political Science', 'Psychology', 'Sociology'] }
        ]
      },
      {
        code: 'class-10',
        name: 'Class 10 CBSE Board',
        semesters: [
          { sem: '10-all', subjects: ['Science', 'Mathematics', 'Social Science', 'English', 'Hindi'] }
        ]
      }
    ]
  },
  {
    id: 'kv-school',
    name: 'Kendriya Vidyalaya (KV)',
    type: 'school',
    location: 'Central Campus, Delhi',
    courses: [
      {
        code: 'class-11',
        name: 'Class 11 CBSE',
        semesters: [
          { sem: '11-pcm', subjects: ['Physics', 'Chemistry', 'Mathematics'] },
          { sem: '11-commerce', subjects: ['Accountancy', 'Business Studies', 'Economics'] }
        ]
      }
    ]
  },
  // College Institutions
  {
    id: 'abc-tech',
    name: 'ABC Institute of Technology',
    type: 'college',
    location: 'North Campus, New Delhi',
    courses: [
      {
        code: 'btech-cse',
        name: 'B.Tech Computer Science & Engg',
        semesters: [
          { sem: 1, subjects: ['Engineering Physics', 'Calculus & Algebra', 'C Programming'] },
          { sem: 2, subjects: ['Engineering Mathematics II', 'Data Structures', 'Digital Logic'] },
          { sem: 3, subjects: ['DBMS', 'Operating Systems', 'Discrete Mathematics', 'Computer Architecture'] },
          { sem: 4, subjects: ['Theory of Computation', 'Computer Networks', 'Design & Analysis of Algorithms'] }
        ]
      },
      {
        code: 'btech-mech',
        name: 'B.Tech Mechanical Engineering',
        semesters: [
          { sem: 3, subjects: ['Thermodynamics', 'Fluid Mechanics', 'Strength of Materials'] }
        ]
      }
    ]
  },
  {
    id: 'iit-bombay',
    name: 'IIT Bombay',
    type: 'college',
    location: 'Powai, Mumbai',
    courses: [
      {
        code: 'btech-cse',
        name: 'B.Tech Computer Science',
        semesters: [
          { sem: 3, subjects: ['DBMS', 'Data Structures & Algorithms', 'Logic for CS'] }
        ]
      }
    ]
  },
  {
    id: 'du-delhi',
    name: 'Delhi University (DU)',
    type: 'college',
    location: 'Central Campus, Delhi',
    courses: [
      {
        code: 'bcom-hons',
        name: 'B.Com (Hons)',
        semesters: [
          { sem: 2, subjects: ['Corporate Accounting', 'Business Law', 'Corporate Laws'] },
          { sem: 4, subjects: ['Cost Accounting', 'Income Tax Law', 'Business Mathematics'] }
        ]
      },
      {
        code: 'ba-polsci',
        name: 'BA Political Science (Hons)',
        semesters: [
          { sem: 3, subjects: ['Political Theory', 'Indian Government & Politics', 'Global Politics'] }
        ]
      }
    ]
  },
  {
    id: 'aiims-delhi',
    name: 'AIIMS New Delhi',
    type: 'college',
    location: 'Ansari Nagar, New Delhi',
    courses: [
      {
        code: 'mbbs',
        name: 'MBBS (Medicine & Surgery)',
        semesters: [
          { sem: 1, subjects: ['Human Anatomy', 'Physiology', 'Biochemistry'] },
          { sem: 2, subjects: ['Pathology', 'Pharmacology', 'Microbiology'] }
        ]
      }
    ]
  }
];

export const COLLEGES_DATA = INSTITUTIONS_DATA;

export const INITIAL_LISTINGS = [
  // 🎒 SCHOOL SCIENCE
  {
    id: 'school-1',
    title: 'Class 12 Physics Handwritten Formula & Derivations Sheet',
    category: 'digital-notes',
    level: 'school',
    stream: 'science-pcm',
    author: 'Aarav Sharma (98% Board Scorer)',
    subject: 'Physics',
    college: 'Delhi Public School (DPS)',
    course: 'Class 12 CBSE',
    semester: 'Class 12',
    condition: 'Digital Clean Scan',
    originalPrice: 120,
    sellingPrice: 30,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Online Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    seller: {
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      salesCount: 112,
      college: 'DPS R.K. Puram'
    },
    images: [
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Complete Class 12 CBSE Physics revision guide containing all step-by-step derivations for Electrostatics, Ray Optics, Electromagnetic Induction, and Modern Physics.',
    uploadedAt: '1 day ago',
    likesCount: 210,
    pageCount: 54,
    hasAiSummary: true,
    sampleContent: `CLASS 12 PHYSICS DERIVATIONS & FORMULAS
1. ELECTROSTATICS: Gauss Law ∮E·dA = Q/ε₀, Electric dipole field E = 2kp/r³.
2. RAY OPTICS: Lens Maker Formula 1/f = (μ-1)(1/R₁ - 1/R₂), Prism formula μ = sin((A+D_m)/2) / sin(A/2).
3. EMI & AC: Self inductance L = μ₀N²A/l, Resonant frequency f₀ = 1/(2π√LC).`
  },
  // 🎒 SCHOOL COMMERCE
  {
    id: 'school-2',
    title: 'Class 12 Accountancy & Macroeconomics Notes + Solved PYQs',
    category: 'digital-notes',
    level: 'school',
    stream: 'commerce',
    author: 'Priya Verma',
    subject: 'Accountancy',
    college: 'Kendriya Vidyalaya (KV)',
    course: 'Class 12 CBSE',
    semester: 'Class 12',
    condition: 'Verified Free Material',
    originalPrice: 150,
    sellingPrice: 0,
    isFree: true,
    format: 'Digital PDF (FREE)',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    seller: {
      name: 'Priya Verma',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      rating: 5.0,
      salesCount: 75,
      college: 'Kendriya Vidyalaya'
    },
    images: [
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Comprehensive Partnership accounts, Goodwill valuation methods, Share Capital Journal entries, and Balance Sheet formats for Board Exams.',
    uploadedAt: '3 days ago',
    likesCount: 165,
    pageCount: 62,
    hasAiSummary: true
  },
  // 🎒 SCHOOL HUMANITIES / ARTS
  {
    id: 'school-3',
    title: 'Class 12 Themes in Indian History & Political Science NCERT Guide',
    category: 'book',
    level: 'school',
    stream: 'humanities',
    author: 'NCERT & Senior Topper',
    subject: 'History',
    college: 'Delhi Public School (DPS)',
    course: 'Class 12 CBSE',
    semester: 'Class 12',
    condition: 'Like New (Highlighted)',
    originalPrice: 450,
    sellingPrice: 160,
    isFree: false,
    format: 'Physical Book',
    location: 'R.K. Puram / 0.8 km away',
    deliveryOptions: ['Campus Pickup Point', 'Home Delivery'],
    seller: {
      name: 'Rohan Mehra',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      rating: 4.8,
      salesCount: 12,
      college: 'DPS R.K. Puram'
    },
    images: [
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Class 12 History Part 1, 2, 3 books with handwritten timeline charts, Harappan Civilization notes, and Mughal Empire key facts.',
    uploadedAt: '4 days ago',
    likesCount: 45,
    pageCount: 420
  },
  // 🩺 COLLEGE MEDICAL / PHARMA
  {
    id: 'med-1',
    title: 'MBBS Human Anatomy & Histology Master Diagrams Book',
    category: 'book',
    level: 'college',
    stream: 'medical',
    author: 'Dr. B.D. Chaurasia',
    subject: 'Human Anatomy',
    college: 'AIIMS New Delhi',
    course: 'MBBS',
    semester: '1st Year MBBS',
    condition: 'Good (Clean Diagrams)',
    originalPrice: 1400,
    sellingPrice: 550,
    isFree: false,
    format: 'Physical Book Set',
    location: 'Ansari Nagar / 1.0 km away',
    deliveryOptions: ['Campus Pickup Point', 'Home Delivery'],
    seller: {
      name: 'Dr. Sneha Nair',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
      rating: 5.0,
      salesCount: 22,
      college: 'AIIMS New Delhi'
    },
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'B.D. Chaurasia Human Anatomy 4 Volume Set. Includes hand-drawn nerve plexus diagrams, muscle origin/insertion tables, and osteology notes.',
    uploadedAt: '2 days ago',
    likesCount: 94,
    pageCount: 1250
  },
  // 💼 COLLEGE COMMERCE (B.COM)
  {
    id: 'comm-1',
    title: 'B.Com (Hons) Corporate Accounting & Business Law Textbooks',
    category: 'book',
    level: 'college',
    stream: 'commerce',
    author: 'J.R. Monga',
    subject: 'Corporate Accounting',
    college: 'Delhi University (DU)',
    course: 'B.Com (Hons)',
    semester: 'Semester 2',
    condition: 'Good',
    originalPrice: 780,
    sellingPrice: 280,
    isFree: false,
    format: 'Physical Book',
    location: 'North Campus DU / 0.4 km away',
    deliveryOptions: ['Campus Pickup Point', 'Home Delivery'],
    seller: {
      name: 'Neha Kapoor',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      rating: 4.7,
      salesCount: 18,
      college: 'Delhi University'
    },
    images: [
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Complete text for Corporate Accounting. Includes Solved Numerical Problems for Issue of Shares, Amalgamation, Liquidation, and Holding Companies.',
    uploadedAt: '3 days ago',
    likesCount: 52,
    pageCount: 640
  },
  // 💻 COLLEGE COMPUTER SCIENCE
  {
    id: 'notes-1',
    title: 'DBMS Complete Unit 1–5 Handwritten Master Notes',
    category: 'digital-notes',
    level: 'college',
    stream: 'cs-it',
    author: 'Ananya Gupta (Branch Topper)',
    subject: 'DBMS',
    college: 'IIT Bombay',
    course: 'B.Tech CSE',
    semester: 'Semester 3',
    condition: 'Digital Clean Scan',
    originalPrice: 150,
    sellingPrice: 35,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Online Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    seller: {
      name: 'Ananya Gupta',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      salesCount: 88,
      college: 'IIT Bombay'
    },
    images: [
      'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Crisp handwritten notes with diagrams for ER Modeling, Relational Algebra, SQL queries, B+ Trees, 1NF to 5NF Normalization, and Transaction Concurrency.',
    uploadedAt: '1 day ago',
    likesCount: 142,
    pageCount: 87,
    hasAiSummary: true,
    sampleContent: `DATABASE MANAGEMENT SYSTEMS - UNIT 1 & 2
1. ER MODELING: Entity, Attributes, Weak Entity Sets, Multi-valued attributes.
2. RELATIONAL ALGEBRA: Selection (σ), Projection (π), Cartesian Product (×), Natural Join (∯).
3. NORMALIZATION:
   - 1NF: Atomic values only.
   - 2NF: 1NF + No partial dependencies (non-prime depends on whole key).
   - 3NF: 2NF + No transitive dependencies (A -> B, B -> C).
   - BCNF: For every X -> Y, X must be a super key.`
  },
  // ⚙️ COLLEGE CORE ENGINEERING
  {
    id: 'engg-1',
    title: 'Thermodynamics & Fluid Mechanics Core Notes',
    category: 'physical-notes',
    level: 'college',
    stream: 'core-engg',
    author: 'Kartik Singhal',
    subject: 'Thermodynamics',
    college: 'ABC Institute of Technology',
    course: 'B.Tech Mechanical',
    semester: 'Semester 3',
    condition: 'Like New (Bound Notebook)',
    originalPrice: 250,
    sellingPrice: 80,
    isFree: false,
    format: 'Physical Spiral Notebook',
    location: 'North Campus / 0.5 km away',
    deliveryOptions: ['Campus Pickup Point', 'Home Delivery'],
    seller: {
      name: 'Kartik Singhal',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 4.8,
      salesCount: 15,
      college: 'ABC Institute of Tech'
    },
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'First & Second Laws of Thermodynamics, Carnot Cycle, Rankine Cycle, and Bernoulli Equation derivations.',
    uploadedAt: '4 days ago',
    likesCount: 38,
    pageCount: 95
  },
  // 🎨 COLLEGE HUMANITIES
  {
    id: 'arts-1',
    title: 'BA Political Science (Hons) Global Politics & Indian Polity',
    category: 'digital-notes',
    level: 'college',
    stream: 'humanities',
    author: 'Simran Gill',
    subject: 'Political Theory',
    college: 'Delhi University (DU)',
    course: 'BA Political Science',
    semester: 'Semester 3',
    condition: 'Digital Clean Scan',
    originalPrice: 120,
    sellingPrice: 40,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Online Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    seller: {
      name: 'Simran Gill',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      salesCount: 29,
      college: 'Delhi University'
    },
    images: [
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Comprehensive notes on Liberalism, Marxism, Realism in International Relations, Constitution of India Fundamental Rights, and Cold War History.',
    uploadedAt: '2 days ago',
    likesCount: 78,
    pageCount: 74,
    hasAiSummary: true
  },

  // 📜 QUESTION PAPERS & PYQ LISTINGS
  {
    id: 'pyq-1',
    title: 'Class 12 Physics CBSE 5-Year Board Solved Question Papers (2020–2025)',
    category: 'question-paper',
    level: 'school',
    stream: 'science-pcm',
    author: 'Aarav Sharma (98% Board Scorer)',
    subject: 'Physics',
    college: 'Delhi Public School (DPS)',
    course: 'Class 12 CBSE',
    semester: 'Class 12',
    condition: 'Official Answer Keys Included',
    originalPrice: 150,
    sellingPrice: 40,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Online Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2020 - 2025',
    examType: 'CBSE Board Exam',
    hasSolutions: true,
    seller: {
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      salesCount: 112,
      college: 'DPS R.K. Puram'
    },
    images: [
      'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Comprehensive compilation of CBSE Class 12 Physics Question Papers from 2020 to 2025 with official step-by-step marking scheme answers and high-yield numerical shortcuts.',
    uploadedAt: '2 hours ago',
    likesCount: 310,
    pageCount: 78,
    hasAiSummary: true,
    sampleContent: `CBSE CLASS 12 PHYSICS 2024 BOARD QUESTION PAPER (SET 1)
Q1. Two point charges +q and -2q are placed at distance d apart. Find the location of point on line joining them where electric potential is zero. [2 Marks]
Solution: Let potential be zero at point P at distance x from +q.
V_total = k(q/x) + k(-2q / (d-x)) = 0  =>  1/x = 2/(d-x)  =>  d-x = 2x  =>  x = d/3 from charge +q.

Q2. State Huygens Principle. Derive Snell Law of Refraction using wave theory. [3 Marks]`
  },
  {
    id: 'pyq-2',
    title: 'Class 12 Accountancy Board Exam Model Question Papers + PYQs',
    category: 'question-paper',
    level: 'school',
    stream: 'commerce',
    author: 'Priya Verma',
    subject: 'Accountancy',
    college: 'Kendriya Vidyalaya (KV)',
    course: 'Class 12 CBSE',
    semester: 'Class 12',
    condition: 'Verified Free Material',
    originalPrice: 100,
    sellingPrice: 0,
    isFree: true,
    format: 'Digital PDF (FREE)',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2025 Edition',
    examType: 'Board Sample Paper',
    hasSolutions: true,
    seller: {
      name: 'Priya Verma',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      rating: 5.0,
      salesCount: 145,
      college: 'KV Central Campus'
    },
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80'
    ],
    description: '10 Fully solved model papers strictly based on the 2025 CBSE Accountancy sample paper guidelines with Partnership, Company Accounts, and Financial Analysis.',
    uploadedAt: '1 day ago',
    likesCount: 195,
    pageCount: 62,
    hasAiSummary: true,
    sampleContent: `CLASS 12 ACCOUNTANCY MODEL PAPER 2025
Q1. A and B are partners sharing profits in 3:2. C is admitted for 1/5th share. Calculate New Profit Sharing Ratio.
Solution: Remaining share = 1 - 1/5 = 4/5. A new = 3/5 * 4/5 = 12/25. B new = 2/5 * 4/5 = 8/25. C = 5/25. Ratio = 12:8:5.`
  },
  {
    id: 'pyq-3',
    title: 'IIT Bombay DBMS Mid-Sem & End-Sem Exam Papers with Answer Keys (2021–2025)',
    category: 'question-paper',
    level: 'college',
    stream: 'cs-it',
    author: 'Ananya Gupta (Branch Topper)',
    subject: 'DBMS',
    college: 'IIT Bombay',
    course: 'B.Tech CSE',
    semester: 'Semester 3',
    condition: 'Official Solutions Included',
    originalPrice: 180,
    sellingPrice: 45,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2021 - 2025',
    examType: 'University Semester Exam',
    hasSolutions: true,
    seller: {
      name: 'Ananya Gupta',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      salesCount: 88,
      college: 'IIT Bombay'
    },
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Original IIT Bombay CSE Database Management Systems past 4 years mid-sem and end-sem question papers with verified solutions by TAs.',
    uploadedAt: 'Yesterday',
    likesCount: 280,
    pageCount: 46,
    hasAiSummary: true,
    sampleContent: `IIT BOMBAY CS-317 DBMS MID-SEM 2024
Q1. Given relation R(A,B,C,D,E) with FDs {A->BC, CD->E, B->D, E->A}. Find all candidate keys of R.
Solution: Compute attribute closures:
(A)+ = A B C D E => A is candidate key.
(E)+ = E A B C D => E is candidate key.
(BC)+ = B C D E A => BC is candidate key.
Candidate keys: {A, E, BC}.`
  },
  {
    id: 'pyq-4',
    title: 'AIIMS MBBS Human Anatomy Past 5-Year Professional Exam Solved Papers',
    category: 'question-paper',
    level: 'college',
    stream: 'medical',
    author: 'Dr. Rohan Mehra',
    subject: 'Human Anatomy',
    college: 'AIIMS New Delhi',
    course: 'MBBS 1st Professional',
    semester: 'Year 1',
    condition: 'Detailed Diagram Solutions',
    originalPrice: 300,
    sellingPrice: 60,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2020 - 2025',
    examType: 'Professional Medical Exam',
    hasSolutions: true,
    seller: {
      name: 'Dr. Rohan Mehra',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
      rating: 4.95,
      salesCount: 64,
      college: 'AIIMS New Delhi'
    },
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'AIIMS 1st Prof MBBS Gross Anatomy & Histology previous year questions with labeled anatomical diagrams and clinical case problem solutions.',
    uploadedAt: '3 days ago',
    likesCount: 175,
    pageCount: 92,
    hasAiSummary: true,
    sampleContent: `AIIMS 1st PROF ANATOMY EXAM 2024
Q1. Describe the Brachial Plexus under: (a) Roots & Trunks (b) Branches (c) Applied Anatomy (Erb Duchenne Palsy). [10 Marks]
Solution: Roots C5-T1 form Upper (C5,C6), Middle (C7), Lower (C8,T1) trunks. Erb Palsy caused by injury to upper trunk (Waiter Tip hand deformity).`
  },
  {
    id: 'pyq-5',
    title: 'Class 12 NCERT History & Political Science 10-Year Solved Board PYQs',
    category: 'question-paper',
    level: 'school',
    stream: 'humanities',
    author: 'Sunita Rao',
    subject: 'History',
    college: 'Delhi Public School (DPS)',
    course: 'Class 12 CBSE',
    semester: 'Class 12',
    condition: 'Point-wise Model Answers',
    originalPrice: 120,
    sellingPrice: 35,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2015 - 2025',
    examType: 'CBSE Board Exam',
    hasSolutions: true,
    seller: {
      name: 'Sunita Rao',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 4.85,
      salesCount: 52,
      college: 'DPS R.K. Puram'
    },
    images: [
      'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=600&auto=format&fit=crop&q=80'
    ],
    description: '10-Year CBSE Humanities board exam paper solutions organized topic-wise: Harappan Civilization, Vijayanagara Empire, Cold War Era, and Indian Politics.',
    uploadedAt: '2 days ago',
    likesCount: 110,
    pageCount: 84
  },
  {
    id: 'pyq-6',
    title: 'B.Tech Core Thermodynamics Past 4-Year University Exam Papers + Worked Solutions',
    category: 'question-paper',
    level: 'college',
    stream: 'core-engg',
    author: 'Kartik Singhal',
    subject: 'Thermodynamics',
    college: 'ABC Institute of Technology',
    course: 'B.Tech Mechanical',
    semester: 'Semester 3',
    condition: 'Step-by-Step Numericals',
    originalPrice: 140,
    sellingPrice: 35,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2021 - 2024',
    examType: 'University Semester Exam',
    hasSolutions: true,
    seller: {
      name: 'Kartik Singhal',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 4.8,
      salesCount: 15,
      college: 'ABC Institute of Tech'
    },
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Complete solved numerical exam papers for Carnot Cycle, Entropy calculations, Rankine Reheat Cycle, and Steam Turbine efficiency.',
    uploadedAt: '4 days ago',
    likesCount: 64,
    pageCount: 58
  },

  // 🏆 COMPETITIVE EXAM PYQ & STUDY MATERIAL ARCHIVE (2015–2025)
  {
    id: 'comp-1',
    title: 'JEE Advanced 10-Year Solved Question Papers (2015–2025) + Topper Physics Tricks',
    category: 'question-paper',
    level: 'competitive',
    stream: 'competitive-jee',
    author: 'Aarav Sharma (AIR 412 JEE Adv)',
    subject: 'Physics & Mathematics',
    college: 'IIT Bombay',
    course: 'JEE Advanced Preparation',
    semester: 'Target 2025/2026',
    condition: 'Official Answer Key + Video Hints',
    originalPrice: 250,
    sellingPrice: 50,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2015 - 2025',
    examType: 'JEE Advanced National Entrance',
    hasSolutions: true,
    seller: {
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      rating: 4.95,
      salesCount: 340,
      college: 'IIT Bombay'
    },
    images: [
      'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Complete 10-year JEE Advanced solved question papers (Paper 1 & Paper 2) with step-by-step solution derivations, weightage breakdown, and formula cheat codes.',
    uploadedAt: '5 hours ago',
    likesCount: 420,
    pageCount: 145,
    hasAiSummary: true,
    sampleContent: `JEE ADVANCED 2024 PAPER 1 (PHYSICS)
Q. A uniform disc of mass M and radius R rotates about its central axis. Find rotational kinetic energy when omega = sqrt(2gh/R^2).
Solution: K_rot = 1/2 I omega^2 = 1/2 (1/2 M R^2) (2gh/R^2) = 1/2 M g h.`
  },
  {
    id: 'comp-2',
    title: 'NEET-UG Medical Entrance 8-Year Solved Biology & Chemistry Papers (2017–2025)',
    category: 'question-paper',
    level: 'competitive',
    stream: 'competitive-neet',
    author: 'Dr. Rohan Mehra',
    subject: 'Biology & Chemistry',
    college: 'AIIMS New Delhi',
    course: 'NEET-UG Medical Entrance',
    semester: 'Target 2025/2026',
    condition: 'NCERT Line-by-Line Mapped',
    originalPrice: 220,
    sellingPrice: 45,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2017 - 2025',
    examType: 'NEET National Medical Entrance',
    hasSolutions: true,
    seller: {
      name: 'Dr. Rohan Mehra',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
      rating: 4.98,
      salesCount: 290,
      college: 'AIIMS New Delhi'
    },
    images: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'NEET-UG past 8 years question paper archive with NCERT textbook line references for every single Biology and Chemistry question.',
    uploadedAt: '1 day ago',
    likesCount: 380,
    pageCount: 160,
    hasAiSummary: true,
    sampleContent: `NEET-UG 2024 BIOLOGY
Q. Identify the correct sequence of phases in Cell Cycle:
Solution: G1 -> S -> G2 -> M phase (Mitosis/Meiosis). Ref: NCERT Class 11 Chapter 10 Page 163.`
  },
  {
    id: 'comp-3',
    title: 'GATE Computer Science (CS/IT) Past 10-Year Topic-Wise Solved PYQs (2015–2025)',
    category: 'question-paper',
    level: 'competitive',
    stream: 'competitive-gate',
    author: 'Ananya Gupta',
    subject: 'Algorithms, OS, DBMS & TOC',
    college: 'IIT Bombay',
    course: 'GATE CS Entrance',
    semester: 'Target GATE 2026',
    condition: 'Verified TA Solutions',
    originalPrice: 300,
    sellingPrice: 60,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2015 - 2025',
    examType: 'GATE National PG Entrance',
    hasSolutions: true,
    seller: {
      name: 'Ananya Gupta',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      rating: 4.92,
      salesCount: 185,
      college: 'IIT Bombay'
    },
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Topic-wise segregated GATE CS question bank from 2015 to 2025 covering Data Structures, Algorithms, Compiler Design, Computer Networks, and Engineering Mathematics.',
    uploadedAt: '2 days ago',
    likesCount: 250,
    pageCount: 195,
    hasAiSummary: true
  },
  {
    id: 'comp-4',
    title: 'UPSC Prelims General Studies (GS-1 & CSAT) 10-Year Solved Papers (2015–2025)',
    category: 'question-paper',
    level: 'competitive',
    stream: 'competitive-upsc',
    author: 'Simran Gill',
    subject: 'Polity, History, Economy, Env',
    college: 'Delhi University',
    course: 'UPSC Civil Services',
    semester: 'Target UPSC 2025/2026',
    condition: 'Detailed Explanations Included',
    originalPrice: 350,
    sellingPrice: 70,
    isFree: false,
    format: 'Digital PDF',
    location: 'Instant Download Access',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2015 - 2025',
    examType: 'UPSC Civil Services Prelims',
    hasSolutions: true,
    seller: {
      name: 'Simran Gill',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 4.9,
      salesCount: 140,
      college: 'Delhi University'
    },
    images: [
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'UPSC Civil Services Prelims 10-year complete solved papers with multi-statement analysis, trend charts, and CSAT aptitude tricks.',
    uploadedAt: '3 days ago',
    likesCount: 310,
    pageCount: 210,
    hasAiSummary: true
  },
  {
    id: 'comp-5',
    title: 'CUET-UG Entrance Exam 2022–2025 Solved Domain Question Papers (Physics, Math, Econ)',
    category: 'question-paper',
    level: 'competitive',
    stream: 'competitive-cuet',
    author: 'Priya Verma',
    subject: 'CUET Domain Subjects',
    college: 'Kendriya Vidyalaya (KV)',
    course: 'CUET-UG Central Univ Entrance',
    semester: 'Target CUET 2025',
    condition: 'Verified Free Material',
    originalPrice: 150,
    sellingPrice: 0,
    isFree: true,
    format: 'Digital PDF (FREE)',
    location: 'Instant Download',
    deliveryOptions: ['Instant Download', 'Print Physical Copy'],
    examYear: '2022 - 2025',
    examType: 'CUET Central Univ Entrance',
    hasSolutions: true,
    seller: {
      name: 'Priya Verma',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      rating: 5.0,
      salesCount: 210,
      college: 'KV Central Campus'
    },
    images: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'NTA CUET-UG official memory-based solved papers for Physics, Chemistry, Mathematics, Economics, and General Test.',
    uploadedAt: '4 days ago',
    likesCount: 190,
    pageCount: 110,
    hasAiSummary: true
  }
];



export const INITIAL_USER = {
  name: 'Kripa Sharma',
  college: 'ABC Institute of Technology',
  course: 'B.Tech Computer Science & Engg',
  semester: 'Semester 3',
  rollNo: '22CSE094',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  wallet: {
    availableBalance: 420,
    totalEarned: 480,
    platformFeePaid: 60
  },
  stats: {
    booksSold: 2,
    notesShared: 4,
    scannedDocs: 3,
    pagesSaved: 420
  },
  scannedDocs: [
    {
      id: 'scan-101',
      title: 'Data Structures Unit 1 Notes',
      date: '2026-08-20',
      pageCount: 14,
      thumbnail: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=300&auto=format&fit=crop&q=80',
      aiProcessed: true,
      summaryText: 'Covers Arrays, Linked Lists (Singly & Doubly), Stack LIFO operations, Queue FIFO operations, and Polynomial Addition.'
    },
    {
      id: 'scan-102',
      title: 'Digital Electronics Logic Gates Lab',
      date: '2026-08-22',
      pageCount: 8,
      thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&auto=format&fit=crop&q=80',
      aiProcessed: false,
      summaryText: 'K-Map Minimization, NAND/NOR Universal Gates, Karnaugh Map 4-variable reduction examples.'
    }
  ],
  printOrders: [
    {
      id: 'ORD-8921',
      docTitle: 'DBMS Complete Unit 1–5 Master Notes',
      pageCount: 87,
      paperType: 'A4 Standard (70 GSM)',
      printStyle: 'Black & White',
      binding: 'Spiral Binding',
      quantity: 1,
      totalCost: 145,
      deliveryMethod: 'Campus Pickup Point (Library Block A)',
      status: 'Printing in Progress',
      orderDate: '2026-08-24'
    }
  ]
};

export const PRINT_PRICING = {
  bwPerPage: 1.25,
  colorPerPage: 3.50,
  singleSidedMultiplier: 1.0,
  doubleSidedMultiplier: 0.85,
  paper70GSM: 0,
  paper80GSM: 0.25,
  paper100GSMA4: 0.75,
  bindings: {
    none: 0,
    stapled: 10,
    spiral: 25,
    softcover: 50,
    hardcover: 90
  },
  delivery: {
    pickup: 10,
    home: 45
  }
};
