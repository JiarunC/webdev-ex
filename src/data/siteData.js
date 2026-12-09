import washuGinkgo from '../assets/washu-ginkgo.png'
import washuColonnade from '../assets/washu-colonnade.png'
import washuMcKelveyHall from '../assets/washu-mckelvey-hall.jpg'
import washuMcKelveyQuad from '../assets/washu-mckelvey-quad.png'
import washuBrookingsSteps from '../assets/washu-brookings-steps.png'
import washuBrookingsTowers from '../assets/washu-brookings-towers.png'

export const CSE_ROOT = 'https://cse.washu.edu'
export const CLASS_SCHEDULE_SEARCH_URL =
  'https://registrar.washu.edu/classes-registration/class-schedule-search/'

export const utilityCseResources = [
  {
    label: 'PhD Students',
    href: 'https://cse.washu.edu/academics/graduate/current-students/PhD-Students.html',
  },
  {
    label: "Master's Students",
    href: 'https://cse.washu.edu/academics/graduate/current-students/Resources-for-Current-Masters-Students.html',
  },
]

export const utilityEngineeringResources = [
  {
    label: 'Prospective Students',
    href: 'https://engineering.washu.edu/resources-for/prospective-students.html',
  },
  {
    label: 'Current Students',
    href: 'https://engineering.washu.edu/resources-for/current-students.html',
  },
  {
    label: 'Faculty & Staff',
    href: 'https://engineering.washu.edu/resources-for/faculty-staff.html',
  },
  {
    label: 'Alumni',
    href: 'https://engineering.washu.edu/offices-services/alumni/index.html',
  },
  {
    label: 'Industry',
    href: 'https://engineering.washu.edu/offices-services/non-academic/industry-relations/index.html',
  },
]

export const applyDropdownData = {
  image: washuBrookingsTowers,
  headline: "It's easy to start your application.",
  links: [
    {
      label: 'Undergraduate Admissions',
      href: 'https://engineering.washu.edu/academics/undergraduate-admissions/index.html',
    },
    {
      label: 'Graduate Admissions',
      href: 'https://gradadmit.wustl.edu/apply/?sr=4503835c-76a0-44d8-b086-00f19e2bb810',
    },
    {
      label: 'Dual Degree Program',
      href: 'https://engineering.washu.edu/academics/dual-degree-program/index.html',
    },
  ],
  gradNote: {
    label: 'Graduate applicants: Attend an info session and skip the application fee',
    href: 'https://engineering.washu.edu/academics/graduate-admissions/recruitment-schedule.html#infosessions',
  },
}

export const primaryNavItems = [
  {
    id: 'academics',
    label: 'Academics',
    href: 'https://cse.washu.edu/academics/index.html',
    selected: true,
    headline: 'The world needs difference-makers.',
    columns: 3,
    aside: {
      type: 'image',
      src: washuGinkgo,
    },
    items: [
      {
        id: 'grad-programs',
        label: 'Graduate Programs',
        href: 'https://cse.washu.edu/academics/graduate/index.html',
        children: [
          {
            label: 'PhD in Computer Science or Computer Engineering',
            href: 'https://cse.washu.edu/academics/graduate/PhD-in-Computer-Science-or-Computer-Engineering.html',
          },
          {
            label: 'MS in Artificial Intelligence Engineering',
            href: 'https://cse.washu.edu/academics/graduate/MS-in-Artificial-Intelligence.html',
          },
          {
            label: 'MS in Computer Engineering',
            href: 'https://cse.washu.edu/academics/graduate/MS-in-Computer-Engineering.html',
          },
          {
            label: 'MS in Cybersecurity Engineering',
            href: 'https://cse.washu.edu/academics/graduate/MS-in-Cybersecurity-Engineering.html',
          },
          {
            label: 'MEng in Computer Science & Engineering',
            href: 'https://cse.washu.edu/academics/graduate/MEng-in-Computer-Science-Engineering.html',
          },
          {
            label: 'MS in Computer Science',
            href: 'https://cse.washu.edu/academics/graduate/MS-in-Computer-Science.html',
          },
          {
            label: 'Graduate Certificate in Cybersecurity Engineering',
            href: 'https://cse.washu.edu/academics/graduate/Graduate-Certificate-in-Cybersecurity-Engineering.html',
          },
          {
            label: 'Graduate Certificate in Data Mining & Machine Learning',
            href: 'https://cse.washu.edu/academics/graduate/Graduate-Certificate-in-Data-Mining-Machine-Learning.html',
          },
        ],
      },
      {
        id: 'undergrad-programs',
        label: 'Undergraduate Programs',
        href: 'https://cse.washu.edu/academics/undergraduate/index.html',
        children: [
          {
            label: 'Bachelor of Science in Business + Computer Science',
            href: 'https://cse.washu.edu/academics/undergraduate/BS-Business-Computer-Science.html',
          },
          {
            label: 'Bachelor of Science in Computer Engineering',
            href: 'https://cse.washu.edu/academics/undergraduate/BS-Computer-Engineering.html',
          },
          {
            label: 'Bachelor of Science in Computer Science',
            href: 'https://cse.washu.edu/academics/undergraduate/BS-Computer-Science.html',
          },
          {
            label: 'Bachelor of Science in Computer Science + Economics',
            href: 'https://cse.washu.edu/academics/undergraduate/BS-Computer-Science-Economics.html',
          },
          {
            label: 'Bachelor of Science in Computer Science + Math',
            href: 'https://cse.washu.edu/academics/undergraduate/BS-Computer-Science-Math.html',
          },
          {
            label: 'Bachelor of Science in Data Science',
            href: 'https://cse.washu.edu/academics/undergraduate/BS-Data-Science.html',
          },
          {
            label: 'Second Major',
            href: 'https://cse.washu.edu/academics/undergraduate/second-major.html',
          },
          {
            label: 'Minors',
            href: 'https://cse.washu.edu/academics/undergraduate/minors.html',
          },
        ],
      },
      {
        id: 'current-grad-students',
        label: 'Current Graduate Students',
        href: 'https://cse.washu.edu/academics/graduate/current-students/index.html',
        children: [
          {
            label: 'Resources for Current PhD Students',
            href: 'https://cse.washu.edu/academics/graduate/current-students/PhD-Students.html',
          },
          {
            label: "Resources for Current Master's Students",
            href: 'https://cse.washu.edu/academics/graduate/current-students/Resources-for-Current-Masters-Students.html',
          },
        ],
      },
      {
        label: 'Turner Dissertation Award',
        href: 'https://cse.washu.edu/academics/graduate/Turner-Dissertation-Award.html',
      },
      {
        label: 'Undergraduate Research',
        href: 'https://cse.washu.edu/academics/undergraduate/undergraduate-research.html',
      },
      {
        label: 'Course Offerings',
        href: 'https://cse.washu.edu/academics/course-offerings.html',
      },
      {
        label: 'CSE Placement Exam',
        href: 'https://cse.washu.edu/academics/placement-exam.html',
      },
      {
        label: 'Frequently Asked Questions',
        href: 'https://faq.cse.wustl.edu/',
      },
    ],
  },
  {
    id: 'faculty-research',
    label: 'Faculty & Research',
    href: 'https://cse.washu.edu/faculty-research/index.html',
    selected: false,
    headline: 'Creating knowledge for a better world.',
    columns: 3,
    aside: {
      type: 'search',
      prompt: 'Looking for someone?',
      action: 'https://cse.washu.edu/faculty-research/directory.html',
      directoryHref: 'https://cse.washu.edu/faculty-research/directory.html',
      directoryLabel: 'View Faculty Directory',
    },
    items: [
      {
        label: 'Faculty Directory',
        href: 'https://cse.washu.edu/faculty-research/directory.html',
      },
      {
        label: 'Collaborating Faculty',
        href: 'https://cse.washu.edu/faculty-research/collaborating-faculty.html',
      },
      {
        label: 'Collaborating Labs & Centers',
        href: 'https://cse.washu.edu/faculty-research/collaborating-labs-centers.html',
      },
      {
        label: 'Courtesy Appointments',
        href: 'https://cse.washu.edu/faculty-research/courtesy-appointments.html',
      },
      {
        label: 'Other Appointments',
        href: 'https://cse.washu.edu/faculty-research/other-appointments.html',
      },
      {
        id: 'research-areas',
        label: 'Research Areas',
        href: null,
        children: [
          {
            label: 'Computational Systems Biology',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Computational-Systems-Biology.html',
          },
          {
            label: 'Computer Engineering',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Computer-Engineering.html',
          },
          {
            label: 'Cyberphysical Systems',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Cyber-Physical-Systems.html',
          },
          {
            label: 'Cybersecurity and Privacy',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Cybersecurity.html',
          },
          {
            label: 'Graphics, Vision & Imaging',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Graphics-Vision-Imaging.html',
          },
          {
            label: 'Human-Computer Interaction',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Human-Computer-Interaction.html',
          },
          {
            label: 'Machine Learning & Artificial Intelligence',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Machine-Learning-Artificial-Intelligence.html',
          },
          {
            label: 'Natural Language Processing',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Natural-Language-Processing.html',
          },
          {
            label: 'Networked Systems',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Networked-Systems.html',
          },
          {
            label: 'Parallel Computing Technology',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Parallel-Computing-Technology.html',
          },
          {
            label: 'Theoretical Computer Science',
            href: 'https://cse.washu.edu/faculty-research/research-areas/Theoretical-Computer-Science.html',
          },
        ],
      },
    ],
  },
  {
    id: 'news-events',
    label: 'News & Events',
    href: 'https://cse.washu.edu/news-events/index.html',
    selected: false,
    headline: 'Get involved and stay informed.',
    columns: 2,
    aside: {
      type: 'news',
      heading: 'Featured News',
      href: 'https://engineering.washu.edu/news/2026/Model-uses-real-image-to-train-AI-to-look-for-fakes.html',
      image: washuColonnade,
      title: 'Model uses real image to train AI to look for fakes',
      description: 'Nathan Jacobs’ lab tackles detecting AI-generated images with the real thing',
      date: '06.01.2026',
    },
    items: [
      {
        label: 'Events',
        href: 'https://happenings.wustl.edu/department/computer_science_engineering',
        external: true,
      },
      {
        label: 'Latest News',
        href: 'https://cse.washu.edu/news-events/index.html',
      },
      {
        label: 'Academic Calendar',
        href: 'https://engineering.washu.edu/academics/academic-calendar.html',
        external: true,
      },
      {
        label: 'Colloquia series',
        href: 'https://cse.washu.edu/news-events/colloquia-series.html',
      },
    ],
  },
  {
    id: 'about-us',
    label: 'About Us',
    href: 'https://cse.washu.edu/about/index.html',
    selected: false,
    headline: "We're here to create a positive impact in the world.",
    columns: 2,
    aside: {
      type: 'image',
      src: washuBrookingsSteps,
    },
    items: [
      { label: 'About Us', href: 'https://cse.washu.edu/about/index.html' },
      { label: 'Alumni', href: 'https://cse.washu.edu/about/alumni.html' },
      {
        label: 'About the Chair',
        href: 'https://engineering.washu.edu/faculty/Roch-Guerin.html',
        external: true,
      },
      {
        label: 'Advisory Board',
        href: 'https://cse.washu.edu/about/advisory-board.html',
      },
      {
        label: 'Research Innovations History',
        href: 'https://cse.washu.edu/about/research-innovations-history.html',
      },
      { label: 'Staff', href: 'https://cse.washu.edu/about/staff.html' },
    ],
  },
]

export const trendingSearches = [
  {
    label: 'graduate admissions',
    href: 'https://engineering.washu.edu/academics/graduate-admissions/index.html',
  },
  {
    label: 'academic programs',
    href: 'https://engineering.washu.edu/academics/programs/index.html',
  },
  {
    label: 'financial aid',
    href: 'https://engineering.washu.edu/academics/graduate-admissions/tuition-financial-assistance/index.html',
  },
  {
    label: 'academic calendar',
    href: 'https://engineering.washu.edu/academics/academic-calendar.html',
  },
  {
    label: 'maps & directions',
    href: 'https://engineering.washu.edu/about/visit.html',
  },
  {
    label: 'summer school',
    href: 'https://engineering.washu.edu/academics/summer-school.html',
  },
]

export const breadcrumbsData = [
  { label: 'Home', href: 'https://cse.washu.edu/' },
  { label: 'Academics', href: 'https://cse.washu.edu/academics/index.html' },
  {
    label: 'Graduate Programs',
    href: 'https://cse.washu.edu/academics/graduate/index.html',
  },
  { label: 'MS in Computer Science', current: true },
]

export const heroData = {
  headline: 'MS in Computer Science',
  description:
    'The Master of Science in Computer Science is directed toward students with a computer science background who are looking for a program and coursework that is software-focused. Students can select either a pure course option program or incorporate a project or a thesis.',
  images: [
    {
      src: washuMcKelveyHall,
      alt: 'McKelvey Hall at dusk at Washington University in St. Louis',
    },
    {
      src: washuMcKelveyQuad,
      alt: 'McKelvey School of Engineering campus quad at Washington University in St. Louis',
    },
  ],
  rotationIntervalMs: 5000,
  captionText:
    'We invite you to read testimonials from our graduate students on their experience in the program.',
  ctaLabel: 'View student testimonials',
  placeholderNotice:
    'Student testimonials are currently being gathered and will be published here soon.',
}

export const breadthCourseExamples = {
  theory: [
    {
      id: 'cse-5103-513t',
      number: 'CSE 5103 / 513T',
      name: 'Theory of Artificial Intelligence and Machine Learning',
      description:
        'Mathematical foundations for Artificial Intelligence and Machine Learning. An introduction to the PAC-Semantics (Probably Approximately Correct) as a common semantics for knowledge obtained from learning and declarative sources, and the computational problems underlying the acquisition and processing of such knowledge. We emphasize the design and analysis of efficient algorithms for these problems, and examine for which representations these problems are known or believed to be tractable.',
    },
    {
      id: 'cse-5401-541t',
      number: 'CSE 5401 / 541T',
      name: 'Advanced Algorithms',
      description:
        'Provides a broad coverage of fundamental algorithm design techniques with the focus on developing efficient algorithms for solving combinatorial and optimization problems. The topics covered include: review of greedy algorithms, dynamic programming, NP-completeness, approximation algorithms, use of linear and convex programming for approximation, and on-line algorithms. Throughout this course there is an emphasis on correctness proofs and the ability to apply the techniques taught to design efficient algorithms for problems from a wide variety of application areas.',
    },
  ],
  systems: [
    {
      id: 'cse-5306-503s',
      number: 'CSE 5306 / 503S',
      name: 'Rapid Prototype Development and Creative Programming',
      description:
        'This course uses web development as a vehicle for developing skills in rapid prototyping. Students acquire the skills to build a Linux web server in Apache, to write a web site from scratch in PHP, to run an SQL database, to perform scripting in Python, to employ various web frameworks, and to develop modern web applications in client-side and server-side JavaScript. The course culminates with a creative project in which students are able to synthesize the course material into a project of their own interest. The course implements an interactive studio format: after a formal presentation of a topic, students develop a related project under the supervision of the instructor.',
    },
    {
      id: 'cse-5203-523s',
      number: 'CSE 5203 / 523S',
      name: 'Systems Security',
      description:
        'This course examines the intersection between computer design and information security. While performance and efficiency in digital systems have improved markedly in recent decades, computer security has worsened overall in this time frame. To understand why, we will explore the role that design choices play in the security characteristics of modern computer and network systems. Students will use and write software to illustrate mastery of the material. Projects will include identifying security vulnerabilities, exploiting vulnerabilities, and detecting and defending against exploits.',
    },
  ],
  machineOrApplications: [
    {
      id: 'cse-5600-560m',
      number: 'CSE 5600 / 560M',
      name: 'Computer Systems Architecture I',
      description:
        'An exploration of the central issues in computer architecture: instruction set design, addressing and register set design, control unit design, memory hierarchies (cache and main memories, virtual memory), pipelining, instruction scheduling, and parallel systems. The course emphasizes understanding the performance implications of design choices, using architecture modeling and evaluation using simulation techniques.',
    },
    {
      id: 'cse-5504-554a',
      number: 'CSE 5504 / 554A',
      name: 'Geometric Computing for Biomedicine',
      description:
        'With the advance of imaging technologies deployed in medicine, engineering and science, there is a rapidly increasing amount of spatial data sets (e.g., images, volumes, point clouds) that need to be processed, visualized, and analyzed. This course will focus on a number of geometry-related computing problems that are essential in the knowledge discovery process in various spatial-data-driven biomedical applications. These problems include visualization, segmentation, mesh construction and processing, and shape representation and analysis. This course consists of lectures that cover theories and algorithms, and it includes a series of hands-on programming projects using real-world data collected by various imaging techniques (e.g., CT, MRI, electron cryomicroscopy).',
    },
  ],
}

export const pageNavigationTree = [
  {
    id: 'nav-general-requirements',
    label: 'General Degree Requirements',
    href: '#general-degree-requirements',
    children: [
      {
        id: 'nav-5000-coursework',
        label: '5000-Level CSE Coursework',
        href: '#cse-5000-coursework',
        children: [
          { label: 'Breadth Coursework Section', href: '#breadth-coursework' },
          {
            label: 'Departmental Coursework Section',
            href: '#departmental-coursework',
          },
        ],
      },
      { label: 'Electives Section', href: '#electives-section' },
      {
        label: 'Requesting Out of Department Courses',
        href: '#out-of-department-courses',
      },
      {
        label: 'Credit Restrictions and Grading Policies',
        href: '#credit-and-grading-policies',
      },
    ],
  },
  {
    id: 'nav-course-option',
    label: 'Course Option',
    href: '#course-option',
  },
  {
    id: 'nav-masters-capstone',
    label: "Thesis / Project Option: Master's Capstone",
    href: '#masters-capstone',
    children: [
      {
        label: 'Project and Thesis Defense Options',
        href: '#capstone-defense-options',
      },
      {
        id: 'nav-progress-report',
        label: 'The Progress Report',
        href: '#progress-report',
        children: [
          {
            label: 'Preparing and Submitting the Progress Report',
            href: '#preparing-progress-report',
          },
          {
            label: 'Outcomes of the Progress Report',
            href: '#outcomes-progress-report',
          },
        ],
      },
      {
        label: 'Process for Termination of a Project or Thesis',
        href: '#termination-process',
      },
    ],
  },
  {
    id: 'nav-project-showcase',
    label: "Master's Project and Thesis Showcase",
    href: '#project-thesis-showcase',
  },
]

export const prospectiveStudentTree = [
  {
    id: 'prospective-application',
    label: 'Application',
    defaultOpen: true,
    links: [
      {
        label: 'Start Your Application',
        href: 'https://gradadmit.wustl.edu/apply/?sr=4503835c-76a0-44d8-b086-00f19e2bb810',
        external: true,
      },
      {
        label: 'Application Process & Deadlines',
        href: 'https://engineering.washu.edu/academics/graduate-admissions/application-checklist.html',
      },
    ],
  },
  {
    id: 'prospective-other-programs',
    label: 'Other Programs and Certificates',
    defaultOpen: true,
    links: [
      {
        label: 'PhD in Computer Science or Computer Engineering',
        href: 'https://cse.washu.edu/academics/graduate/PhD-in-Computer-Science-or-Computer-Engineering.html',
      },
      {
        label: 'MS in Artificial Intelligence Engineering',
        href: 'https://cse.washu.edu/academics/graduate/MS-in-Artificial-Intelligence.html',
      },
      {
        label: 'MS in Computer Engineering',
        href: 'https://cse.washu.edu/academics/graduate/MS-in-Computer-Engineering.html',
      },
      {
        label: 'MS in Cybersecurity Engineering',
        href: 'https://cse.washu.edu/academics/graduate/MS-in-Cybersecurity-Engineering.html',
      },
      {
        label: 'MEng in Computer Science & Engineering',
        href: 'https://cse.washu.edu/academics/graduate/MEng-in-Computer-Science-Engineering.html',
      },
      {
        label: 'Graduate Certificate in Data Mining & Machine Learning',
        href: 'https://cse.washu.edu/academics/graduate/Graduate-Certificate-in-Data-Mining-Machine-Learning.html',
      },
      {
        label: 'Graduate Certificate in Cybersecurity Engineering',
        href: 'https://cse.washu.edu/academics/graduate/Graduate-Certificate-in-Cybersecurity-Engineering.html',
      },
      {
        label: 'Turner Dissertation Award',
        href: 'https://cse.washu.edu/academics/graduate/Turner-Dissertation-Award.html',
      },
    ],
  },
  {
    id: 'prospective-courses-research',
    label: 'Courses and Faculty Research',
    defaultOpen: true,
    links: [
      {
        label: 'Courses',
        href: CLASS_SCHEDULE_SEARCH_URL,
        external: true,
      },
      {
        label: 'Faculty & Research',
        href: 'https://cse.washu.edu/faculty-research/index.html',
      },
    ],
  },
]

export const currentStudentLinks = [
  {
    label: "Resources for Current Master's Students",
    href: 'https://cse.washu.edu/academics/graduate/current-students/Resources-for-Current-Masters-Students.html',
    diff: false,
  },
  {
    label: 'Courses',
    href: CLASS_SCHEDULE_SEARCH_URL,
    external: true,
    diff: true,
  },
  {
    label: "Frequently asked questions for Master's degree students",
    href: 'https://engineering.washu.edu/offices-services/student-services/graduate-student-services/FAQs.html',
    diff: true,
  },
  {
    label: 'Graduate Bulletin',
    href: 'https://bulletin.wustl.edu/grad/engineering/',
    external: true,
    diff: false,
  },
  {
    label: 'Academic Calendar',
    href: 'https://engineering.washu.edu/academics/academic-calendar.html',
    diff: false,
  },
  {
    label: 'Current Graduate Students',
    href: 'https://cse.washu.edu/academics/graduate/current-students/index.html',
    diff: true,
  },
]

export const footerDepartments = [
  { label: 'Biomedical Engineering', href: 'https://bme.washu.edu/' },
  { label: 'Computer Science & Engineering', href: 'https://cse.washu.edu/' },
  {
    label: 'Division of Engineering Education',
    href: 'https://engineering.washu.edu/education/index.html',
  },
  { label: 'Electrical & Systems Engineering', href: 'https://ese.washu.edu/' },
  {
    label: 'Energy, Environmental & Chemical Engineering',
    href: 'https://eece.washu.edu/',
  },
  {
    label: 'Mechanical Engineering & Materials Science',
    href: 'https://mems.washu.edu/',
  },
  {
    label: 'Sever Institute',
    href: 'https://sever.washu.edu/',
    suffix: ' - professional degrees',
  },
]

export const footerResources = [
  { label: 'Canvas', href: 'https://mycanvas.wustl.edu/' },
  {
    label: 'Directory',
    href: 'https://engineering.washu.edu/about/school-organization/directory.html',
  },
  { label: 'Emergency Management', href: 'https://emergency.wustl.edu/' },
  {
    label: 'Engineering IT',
    href: 'https://engineering.washu.edu/offices-services/non-academic/EIT/index.html',
  },
  {
    label: 'Maps & Directions',
    href: 'https://engineering.washu.edu/about/visit.html',
  },
  {
    label: 'Make a Gift',
    href: 'https://gifts.wustl.edu/?0_d_tr1=52&sc=21',
  },
  { label: 'Workday', href: 'https://workday.wustl.edu/' },
]
