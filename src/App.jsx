import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, ArrowUpRight, Award, BrainCircuit,
  BriefcaseBusiness, Check, Code2, ExternalLink, FileText, GraduationCap,
  Layers3, Mail, Menu, Network, Sparkles, X, Zap
} from 'lucide-react';
import './App.css';

const projects = [
  {
    number: '01', name: 'Grievance Intelligence Platform', category: 'AI / NLP / PUBLIC IMPACT',
    description: 'A multilingual grievance intelligence platform focused on complaint classification, duplicate detection, recurring issue discovery and root-cause insights.',
    stack: ['Python', 'NLP', 'Machine Learning', 'React'],
    github: 'https://github.com/TanujWarwade/Grievance_Intelligence_Platform',
    demo: 'https://grievance-intelligence-frontend-seven.vercel.app/',
    featured: true, mark: 'GI', tone: 'blue',
    points: ['Hindi and English complaint analysis', 'Duplicate and near-duplicate detection', 'Root-cause and trend intelligence']
  },
  {
    number: '02', name: 'Car Price Predictor', category: 'MACHINE LEARNING / PREDICTIVE ANALYTICS',
    description: 'A machine-learning project that estimates vehicle prices from relevant vehicle attributes through a deployed prediction experience.',
    stack: ['Python', 'Machine Learning', 'Data Science'],
    github: 'https://github.com/TanujWarwade/car-price-predictor',
    demo: 'https://car-price-predictor-omega.vercel.app/',
    featured: true, mark: 'CP', tone: 'violet',
    points: ['Vehicle attribute-based prediction', 'Machine-learning workflow', 'Live web application']
  },
  {
    number: '03', name: 'MoodBeats', category: 'AI / RECOMMENDATION SYSTEM',
    description: 'An emotion-aware music recommendation experience driven by audio features, classification pipelines and personalized mood filtering.',
    stack: ['Python', 'Pandas', 'Scikit-learn'],
    github: 'https://github.com/TanujWarwade/MoodBeats',
    demo: 'https://moodbeats-tnj.vercel.app/', mark: 'MB', tone: 'pink',
    points: ['Mood-based music recommendations', 'Audio feature analysis', 'Personalized filtering']
  },
  {
    number: '04', name: 'Monsoon Prediction System', category: 'AI / DATA SCIENCE / FORECASTING',
    description: 'A Smart India Hackathon project using historical weather data and machine learning to forecast rainfall and monsoon patterns.',
    stack: ['TypeScript', 'Python', 'Machine Learning'],
    github: 'https://github.com/TanujWarwade/Monsoon-Prediction-System', mark: 'MP', tone: 'cyan',
    points: ['Historical weather data processing', 'Rainfall and monsoon forecasting', 'Data-informed planning']
  },
  {
    number: '05', name: 'FairRide', category: 'FULL-STACK / MOBILITY',
    description: 'A transparent cab-fare estimation platform with route-based dynamic pricing and a clear, trust-focused ride breakdown.',
    stack: ['JavaScript', 'Node.js', 'Express'],
    github: 'https://github.com/TanujWarwade/FairRide', mark: 'FR', tone: 'orange',
    points: ['Transparent fare estimation', 'Route-based pricing logic', 'Clear ride breakdown']
  },
  {
    number: '06', name: 'Krishi-Cart', category: 'AI / FULL-STACK / AGRITECH',
    description: 'A direct farmer-to-buyer marketplace featuring ML-powered crop-pricing recommendations and a secure commerce workflow.',
    stack: ['MongoDB', 'Node.js', 'Python'],
    github: 'https://github.com/TanujWarwade/Krishi-Cart', mark: 'KC', tone: 'green',
    points: ['Farmer-to-buyer marketplace', 'Crop-pricing recommendations', 'Commerce workflow']
  },
  {
    number: '07', name: 'Cab Playlist', category: 'WEB APPLICATION / MUSIC',
    description: 'A travel companion web app featuring curated music for cab rides, road trips and high-energy travel moments.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/TanujWarwade/Cab-Playlist',
    demo: 'https://cab-playlist.vercel.app/', mark: 'CL', tone: 'amber',
    points: ['Travel-focused playlists', 'Mood and genre discovery', 'Responsive web experience']
  }
];

const skillGroups = [
  { title: 'AI & MACHINE LEARNING', icon: BrainCircuit, skills: ['Machine Learning', 'Natural Language Processing', 'PyTorch', 'Scikit-learn', 'Model Evaluation'] },
  { title: 'DATA & PROGRAMMING', icon: Code2, skills: ['Python', 'C++', 'JavaScript', 'SQL', 'Pandas', 'NumPy'] },
  { title: 'DEVELOPMENT', icon: Layers3, skills: ['React', 'Node.js', 'Express', 'MongoDB', 'HTML', 'CSS'] },
  { title: 'TOOLS & WORKFLOW', icon: Network, skills: ['Prompt Engineering', 'AI-assisted Development', 'Tableau', 'Power BI', 'Git', 'GitHub', 'VS Code', 'Vercel', 'REST APIs'] }
];

const credentials = [
  ['Introduction to Machine Learning', 'NPTEL · IIT Kharagpur', '/certificates/nptel-introduction-to-machine-learning.png'],
  ['AI & ML Internship', 'SkillNexis', '/certificates/skillnexis-ml-ai-internship.pdf'],
  ['Python for Data Science', 'Certificate', '/certificates/python-for-data-science-certificate.pdf'],
  ['AWS DevOps', 'Certificate', '/certificates/aws-devops-certificate.pdf'],
  ['Deloitte Data Analyst', 'Deloitte', '/certificates/deloitte-data-analyst.pdf'],
  ['TATA Job Simulation', 'Tata', '/certificates/tata-job-simulation.pdf'],
  ['DSA in C++', 'Certificate', '/certificates/dsa-in-cpp.pdf'],
  ['Python Fundamentals', 'Certificate', '/certificates/python-fundamentals.pdf']
];

const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Credentials', '#credentials'], ['Contact', '#contact']];

function SectionHeading({ index, eyebrow, title, subtitle }) {
  return <div className="section-heading">
    <div className="section-index">{index} <span>/</span> {eyebrow}</div>
    <div className="section-heading-row"><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const filters = ['ALL', 'AI / ML', 'FULL-STACK'];
  const visibleProjects = projects.filter(project => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'AI / ML') return /AI|MACHINE LEARNING|PREDICTIVE|NLP|DATA SCIENCE/i.test(project.category);
    return /FULL-STACK|WEB APPLICATION|MOBILITY/i.test(project.category);
  });

  return <div className="portfolio">
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Tanuj Warwade home"><span className="wordmark-mark">T<span>.</span></span><span className="wordmark-name">TANUJ WARWADE<small>AI/ML ENGINEER · VIBE CODER</small></span></a>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-resume" href="/Tanuj_Resume11.pdf" target="_blank" rel="noreferrer">RESUME <ArrowUpRight size={14}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true"></div>
        <div className="hero-glow hero-glow-one" aria-hidden="true"></div><div className="hero-glow hero-glow-two" aria-hidden="true"></div>
        <div className="hero-content">
          <motion.div className="availability" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
            <span className="status-dot"></span> AI-ASSISTED BUILDER • PROMPT-DRIVEN
          </motion.div>
          <motion.p className="hero-kicker" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.08}}>HELLO, I'M TANUJ WARWADE</motion.p>
          <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.16,duration:.75}}>Building the<br/><span>intelligence</span><br/>behind better ideas<span className="hero-period">.</span></motion.h1>
          <motion.p className="hero-description" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.28}}>AI & ML engineering student and vibe coder. I turn ideas into digital products using clear prompts, AI-powered tools and hands-on iteration—then test, refine and ship what works.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.38}}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="/Tanuj_Resume11.pdf" target="_blank" rel="noreferrer"><FileText size={16}/> View résumé</a>
          </motion.div>
          <motion.div className="hero-socials" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55}}>
            <a href="https://github.com/TanujWarwade" target="_blank" rel="noreferrer"><Code2 size={17}/> GitHub</a>
            <a href="https://www.linkedin.com/in/tanuj-warwade-4351152b6/" target="_blank" rel="noreferrer"><Network size={17}/> LinkedIn</a>
            <a href="mailto:tanujwarwade17@gmail.com"><Mail size={17}/> Email</a>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{delay:.22,duration:.8}}>
          <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
          <div className="visual-card">
            <div className="visual-card-top"><span>PROFILE / 001</span><span className="visual-live"><i></i> OPEN TO OPPORTUNITIES</span></div>
            <div className="portrait-frame"><img src="data:image/webp;base64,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" alt="Portrait of Tanuj Warwade" /></div>
            <div className="visual-card-bottom"><div><strong>Tanuj Warwade</strong><span>AI / ML • SOFTWARE • DATA</span></div><span className="visual-arrow"><ArrowUpRight size={21}/></span></div>
          </div>
          <div className="floating-chip chip-top"><BrainCircuit size={16}/> INTELLIGENT SYSTEMS</div>
          <div className="floating-chip chip-bottom"><Sparkles size={16}/> PROMPT → PRODUCT</div>
        </motion.div>
        <div className="hero-bottom"><span>BASED IN BHOPAL, INDIA</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={14}/></a><span>01 — 06</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curiosity into<br/><em>capability.</em></>} subtitle="I’m an engineering student focused on building a strong foundation in AI, machine learning and software development."/>
        <div className="about-layout">
          <div className="about-copy"><p className="large-copy">I enjoy working at the intersection of <span>data, intelligence and engineering.</span></p><p>I’m a prompt-driven, AI-assisted builder—often called a vibe coder. I use natural-language prompts and AI development tools to turn ideas into working interfaces and applications, then guide the process through testing, debugging and iteration. I enjoy combining this fast-building workflow with my growing foundation in AI, machine learning and software engineering.</p><p>Currently pursuing B.Tech in Artificial Intelligence & Machine Learning at Bansal Institute of Science & Technology, Bhopal.</p><a className="text-link" href="https://github.com/TanujWarwade" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={16}/></a></div>
          <div className="about-facts"><div className="fact-card"><span>01 / EDUCATION</span><GraduationCap/><strong>B.Tech — AI & ML</strong><small>2024 — 2028</small></div><div className="fact-card"><span>02 / ACADEMICS</span><Award/><strong>6.7 CGPA</strong><small>Through 4th semester</small></div><div className="fact-card"><span>03 / FOCUS</span><Zap/><strong>Applied AI</strong><small>Models · Data · Products</small></div><div className="fact-card"><span>04 / APPROACH</span><Sparkles/><strong>Build & iterate</strong><small>Learn by doing</small></div></div>
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionHeading index="02" eyebrow="TECHNICAL TOOLKIT" title={<>Tools for the<br/><em>next challenge.</em></>} subtitle="A growing toolkit across intelligent systems, data and modern application development."/>
        <div className="skill-groups">{skillGroups.map((group,i)=>{const Icon=group.icon;return <motion.article className="skill-group" key={group.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.07}}><div className="skill-group-head"><span>0{i+1}</span><Icon size={21}/></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div></motion.article>})}</div>
      </section>

      <section className="projects-section section-wrap" id="projects">
        <SectionHeading index="03" eyebrow="SELECTED PROJECTS" title={<>Ideas, meet<br/><em>implementation.</em></>} subtitle="A selection of projects exploring machine learning, intelligent applications and useful digital experiences."/>
        <div className="project-toolbar"><span>{String(visibleProjects.length).padStart(2,'0')} PROJECTS</span><div className="project-filters">{filters.map(filter=><button key={filter} className={activeFilter===filter?'selected':''} onClick={()=>setActiveFilter(filter)}>{filter}</button>)}</div></div>
        <div className="project-grid">{visibleProjects.map((project,i)=><motion.article className={'project-card '+(project.featured?'project-featured':'')} key={project.number} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{delay:(i%2)*.08,duration:.5}}>
          <div className={'project-art '+project.tone}><span className="project-art-grid"></span><span className="project-art-number">{project.number} / CASE STUDY</span><strong>{project.mark}</strong><span className="project-art-caption">{project.category}</span></div>
          <div className="project-card-body"><div className="project-card-meta"><span>{project.category}</span>{project.featured&&<span className="featured-label">FEATURED</span>}</div><h3>{project.name}</h3><p>{project.description}</p><ul>{project.points.map(point=><li key={point}>{point}</li>)}</ul><div className="project-stack">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-actions"><a href={project.github} target="_blank" rel="noreferrer"><Code2 size={15}/> Source code <ArrowUpRight size={14}/></a>{project.demo&&<a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a>}</div></div>
        </motion.article>)}</div>
      </section>

      <section className="journey-section section-wrap" id="journey">
        <SectionHeading index="04" eyebrow="EDUCATION & EXPERIENCE" title={<>The foundation<br/><em>in progress.</em></>} subtitle="Learning the fundamentals, applying them through projects and steadily building industry-ready skills."/>
        <div className="journey-grid"><div className="journey-column"><div className="column-label"><GraduationCap size={18}/> EDUCATION</div><article className="journey-card"><span className="journey-date">2024 — 2028</span><h3>B.Tech in Artificial Intelligence & Machine Learning</h3><p className="journey-place">Bansal Institute of Science & Technology · Bhopal</p><div className="journey-grade">6.7 CGPA <span>Through 4th semester</span></div><p>Coursework and learning across AI, machine learning, programming, data structures and core computer science subjects.</p></article><article className="journey-card"><span className="journey-date">2023 — 2024</span><h3>Higher Secondary · Class XII</h3><p className="journey-place">Govt. Excellence School · Pandhurna, MP</p><p>Physics, Chemistry and Mathematics · 68%</p></article></div>
          <div className="journey-column"><div className="column-label"><BriefcaseBusiness size={18}/> INDUSTRY EXPOSURE</div><article className="journey-card"><span className="journey-date">2026 · REMOTE</span><h3>Machine Learning & AI Intern</h3><p className="journey-place">SkillNexis</p><p>Worked with Python-based machine-learning workflows, data preprocessing, feature preparation and model evaluation.</p><div className="journey-tags"><span>Python</span><span>Scikit-learn</span><span>Pandas</span></div><a className="text-link" href="/certificates/skillnexis-ml-ai-internship.pdf" target="_blank" rel="noreferrer">View internship certificate <ArrowUpRight size={15}/></a></article><div className="journey-note"><Sparkles size={18}/><p><strong>Always learning.</strong><br/>Focused on strengthening fundamentals and turning new knowledge into working projects.</p></div></div></div>
      </section>

      <section className="credentials-section section-wrap" id="credentials">
        <SectionHeading index="05" eyebrow="CERTIFICATIONS" title={<>Learning, made<br/><em>verifiable.</em></>} subtitle="Selected credentials and learning milestones. Open a certificate to view its original file."/>
        <div className="credential-grid">{credentials.map(([name,issuer,file],i)=><a className="credential-card" href={file} target="_blank" rel="noreferrer" key={file}><span className="credential-number">{String(i+1).padStart(2,'0')}</span><span className="credential-icon"><Award size={19}/></span><span className="credential-copy"><strong>{name}</strong><small>{issuer}</small></span><ArrowUpRight className="credential-arrow" size={18}/></a>)}</div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel"><div className="contact-orb"></div><div className="section-index">06 <span>/</span> START A CONVERSATION</div><div className="contact-content"><h2>Have a good<br/>problem to <em>solve?</em></h2><p>I'm open to internships, collaborations and opportunities to contribute to meaningful technology. Let's connect.</p><a className="button button-primary" href="mailto:tanujwarwade17@gmail.com">Get in touch <ArrowUpRight size={17}/></a></div><div className="contact-bottom"><a href="mailto:tanujwarwade17@gmail.com"><Mail size={17}/> tanujwarwade17@gmail.com</a><div><a href="https://github.com/TanujWarwade" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2/></a><a href="https://www.linkedin.com/in/tanuj-warwade-4351152b6/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Network/></a></div></div></div>
      </section>
    </main>
    <footer className="site-footer"><a className="footer-brand" href="#home">T<span>.</span> TANUJ WARWADE</a><span>DESIGNED & BUILT WITH INTENTION</span><a href="#home">BACK TO TOP <ArrowUp size={13}/></a><small>© {new Date().getFullYear()} TANUJ WARWADE. ALL RIGHTS RESERVED.</small></footer>
  </div>;
}

export default App;
