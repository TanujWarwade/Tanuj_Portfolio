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
          <div className="visual-card">
            <div className="visual-card-top">
              <span>PROFILE / 001</span>
              <span className="visual-live"><i /> OPEN TO OPPORTUNITIES</span>
            </div>
            <div className="portrait-frame">
              <img src="/tanuj-hero.jpg" alt="Portrait of Tanuj Warwade" />
            </div>
            <div className="visual-card-bottom">
              <div><strong>Tanuj Warwade</strong><span>AI / ML · SOFTWARE · DATA</span></div>
              <span className="visual-arrow"><ArrowUpRight size={20}/></span>
            </div>
          </div>
          <div className="visual-orbit orbit-one" aria-hidden="true"></div>
          <div className="visual-orbit orbit-two" aria-hidden="true"></div>
          <div className="floating-chip chip-top"><BrainCircuit size={16}/> INTELLIGENT SYSTEMS</div>
          <div className="floating-chip chip-bottom"><Code2 size={16}/> BUILT WITH PURPOSE</div>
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
