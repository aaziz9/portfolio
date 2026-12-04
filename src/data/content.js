export const CV_URL = `${import.meta.env.BASE_URL}cv/Abdulaziz_Al_Badi_CV.pdf`
export const EMAIL = 'abdulaziz1998@live.com'

export const links = {
  linkedin: { label: 'linkedin.com/in/abdulaziz-ali-albadi', href: 'https://www.linkedin.com/in/abdulaziz-ali-albadi' },
  github: { label: 'github.com/aaziz9', href: 'https://github.com/aaziz9' },
}

export const sections = [
  { id: 'profile', n: '1', title: 'Profile' },
  { id: 'experience', n: '2', title: 'Experience' },
  { id: 'projects', n: '3', title: 'Projects' },
  { id: 'skills', n: '4', title: 'Skills' },
  { id: 'education', n: '5', title: 'Education' },
  { id: 'contact', n: '6', title: 'Contact' },
]

export const spec = [
  { label: 'Role', value: 'Assistant Specialist, Data Management at Omantel' },
  { label: 'Base', value: 'Muscat, Oman' },
  { label: 'Focus', value: 'ETL and data warehousing, machine learning, generative AI' },
  { label: 'Status', value: 'Open to software, data and ML roles' },
]

export const record = [
  { mark: '1st', what: 'Omantel GenZ Graduate Program', when: '2024' },
  { mark: '10th worldwide', what: 'NASA Lunabotics, Kennedy Space Center', when: '2022' },
  { mark: '2nd, Best Game', what: 'Youth Centre Game Development Bootcamp', when: '2023' },
  { mark: 'Co-author', what: 'Omantel white paper on generative AI in telecom', when: '2025' },
]

export const experience = [
  {
    org: 'Omantel',
    role: 'Assistant Specialist, Data Management',
    unit: 'Data Analytics & AI Platforms',
    where: 'Muscat',
    when: 'Mar 2025 – Present',
    points: [
      'Develop ETL processes and telecom data models on the enterprise data warehouse (SQL, Informatica, Greenplum, Cloudera), and validate Google Analytics staging data for completeness and reconciliation.',
      'Building an integration that loads hourly observability metrics (spans, errors, latency) from SigNoz and ClickHouse into the warehouse through JDBC and Informatica.',
      'Co-authored Omantel’s published white paper on generative AI for customer hyper-personalisation, built on stakeholder interviews across technical, business and innovation teams.',
      'Helped run an AI code-assistance pilot with application developers, from use-case selection to adoption roadmap. The pilot reported an estimated 25–30% time saving.',
      'Helped move the Digital & Applications unit from a legacy tracker to Jira: agile workflows, four training sessions, Confluence guides, and the business case for a 400-user licence renewal.',
    ],
  },
  {
    org: 'Omantel GenZ Graduate Program',
    role: 'AI & Data Science Trainee',
    where: 'Muscat',
    when: 'Jan 2024 – Dec 2024',
    points: [
      'Built Smart Lead Email Drafter, a generative-AI email assistant for Key Account Managers. Ranked 1st among GenZ projects.',
      'Built linear regression and time-series forecasting models in Python, with rotations in the call centre and sales teams.',
    ],
  },
  {
    org: 'Gulf College',
    role: 'Computer Technician',
    where: 'Muscat',
    when: 'Jan 2023 – Apr 2023',
    points: [
      'Supported students, faculty and staff in a Windows, Linux and macOS computer lab, including network troubleshooting and remote diagnostics.',
    ],
  },
  {
    org: 'Freelance PC Builder',
    role: 'Self-employed',
    when: '2013 – Present',
    points: [
      'Spec, assemble and maintain custom PCs for gaming, video production and photo editing, matched to each client’s budget and workload.',
    ],
  },
]

export const projects = [
  {
    id: 'email-drafter',
    n: '3.1',
    title: 'Smart Lead Email Drafter',
    context: 'Omantel GenZ Graduate Program, 2024',
    award: '1st place among GenZ projects',
    plate: 'email',
    caption: 'Request flow, from sign-in to a finished draft.',
    rows: [
      { k: 'Problem', v: 'Key Account Managers draft, summarise and answer client email from long threads by hand.' },
      { k: 'Built', v: 'A FastAPI web app that uses Google’s Text Bison LLM to draft, summarise and reply from previous threads, with Google OAuth 2.0 sign-in, a SQLAlchemy data layer and Docker deployment.' },
      { k: 'Result', v: 'Ranked 1st in the program, built before assistants like Copilot were mainstream.' },
    ],
    stack: ['Python', 'FastAPI', 'Text Bison', 'OAuth 2.0', 'SQLAlchemy', 'Docker'],
  },
  {
    id: 'churn',
    n: '3.2',
    title: 'Telecom Churn Intelligence',
    context: 'Personal project, 2026',
    plate: 'roc',
    caption: 'Schematic ROC curve at the reported test AUC; red mark at the tuned threshold.',
    rows: [
      { k: 'Question', v: 'Which customers of a telecom operator are about to leave, and why?' },
      { k: 'Built', v: 'A Streamlit app on the public IBM Telco dataset (7,043 customers). Compared Logistic Regression, Random Forest and XGBoost, explained predictions with SHAP, and tuned the decision threshold for business value.' },
      { k: 'Result', v: 'Test ROC-AUC 0.84, recall 0.80.' },
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'SHAP', 'Streamlit'],
    repo: 'https://github.com/aaziz9/customer_prediction',
  },
  {
    id: 'observability',
    n: '3.3',
    title: 'Observability metrics in the warehouse',
    context: 'Omantel, in progress',
    plate: 'pipeline',
    caption: 'Hourly load path from tracing backend to enterprise warehouse.',
    rows: [
      { k: 'Goal', v: 'Bring hourly service health (spans, errors, latency) into the same warehouse as the business data.' },
      { k: 'Building', v: 'SQL aggregation in ClickHouse, OpenTelemetry field mapping, and a JDBC and Informatica load into the data warehouse.' },
    ],
    stack: ['SigNoz', 'ClickHouse', 'OpenTelemetry', 'JDBC', 'Informatica', 'SQL'],
  },
]

export const lunabotics = {
  n: '3.4',
  title: 'NASA Lunabotics',
  context: 'Kennedy Space Center, Florida, 2021–22',
  award: '10th worldwide',
  text: 'Programming lead for Florida Tech’s lunar mining robot team, in NASA’s university competition to build a robot that excavates and moves lunar regolith.',
  caption: 'Side elevation of a regolith excavation rover, drawn for illustration.',
}

export const game = {
  n: '3.5',
  title: 'Unity game, bootcamp entry',
  context: 'Youth Centre Game Development Bootcamp, Muscat, Jul 2023',
  award: '2nd place, Best Game',
  text: 'Designed and built a 3D game in Unity and C# during the bootcamp.',
  caption: 'Isometric level blockout, drawn for illustration.',
}

export const skills = [
  { k: 'Programming', v: ['Python', 'SQL', 'C#', 'C++', 'C', 'Java', 'JavaScript', 'HTML / CSS'] },
  { k: 'Data engineering', v: ['ETL', 'Informatica', 'Greenplum', 'Cloudera', 'ClickHouse', 'OpenTelemetry', 'SigNoz', 'Power BI'] },
  { k: 'Data and ML', v: ['pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'SHAP', 'statsmodels', 'Prophet', 'Plotly', 'Matplotlib', 'Seaborn', 'Jupyter', 'Streamlit', 'Google Text Bison'] },
  { k: 'APIs and backend', v: ['FastAPI', 'Uvicorn', 'Pydantic', 'SQLAlchemy', 'REST APIs', 'OAuth 2.0 / OpenID Connect', 'Microsoft Graph API', 'Gmail API'] },
  { k: 'Tools', v: ['Docker', 'Docker Compose', 'Git', 'pytest', 'Linux', 'Jira', 'Confluence', 'Unity'] },
  { k: 'Spoken', v: ['Arabic (native)', 'English (fluent)'] },
]

export const education = {
  degree: 'B.S. Computer Science',
  school: 'Florida Institute of Technology, USA',
  year: '2022',
  coursework: ['Data Structures', 'Operating Systems Design', 'Database Systems', 'Computer Architecture', 'Network Design', 'Computer Graphics Algorithms'],
  courses: [
    { name: 'Microsoft Azure Machine Learning', year: '2025' },
    { name: 'IELTS 6.5, British Council', year: '2016' },
  ],
}
