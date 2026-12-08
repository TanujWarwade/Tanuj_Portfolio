import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Code2, AtSign, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import './App.css';

const projects = [
  { number: '01', title: 'MoodBeats', type: 'AI & ML • Recommendation System', text: 'Emotion-aware music recommendations driven by audio features, classification pipelines and personalized mood filtering.', tags: ['Python', 'Pandas', 'Scikit-learn'], link: 'https://github.com/TanujWarwade/MoodBeats', demo: 'https://moodbeats-tnj.vercel.app/', details: ['Mood-based music recommendation using ML models', 'Audio feature extraction and classification pipeline', 'Personalized suggestions based on emotional state'] },
  { number: '02', title: 'Monsoon Prediction System', type: 'AI & DATA SCIENCE • Forecasting', text: 'A Smart India Hackathon project that uses historical weather data and machine learning to forecast rainfall and monsoon patterns.', tags: ['TypeScript', 'Python', 'Machine Learning'], link: 'https://github.com/TanujWarwade/Monsoon-Prediction-System', details: ['ML-based rainfall and monsoon onset forecasting', 'Historical meteorological data preprocessing', 'Prediction workflow for agriculture and planning'] },
  { number: '03', title: 'FairRide', type: 'WEB DEVELOPMENT • Mobility', text: 'A transparent cab-fare estimation platform with route-based dynamic pricing and a clear, trust-focused ride breakdown.', tags: ['JavaScript', 'Node.js', 'Express'], link: 'https://github.com/TanujWarwade/FairRide', details: ['Transparent cab fare estimation', 'Route-based dynamic pricing logic', 'Clear ride fare breakdown for users'] },
  { number: '04', title: 'Krishi-Cart', type: 'AI & FULL-STACK • AgriTech', text: 'A direct farmer-to-buyer marketplace featuring ML-powered crop-pricing recommendations and a secure commerce workflow.', tags: ['MongoDB', 'Node.js', 'Python'], link: 'https://github.com/TanujWarwade/Krishi-Cart', details: ['Direct farmer-to-buyer marketplace', 'Crop price and recommendation engine', 'Secure commerce workflow'] },
  { number: '05', title: 'Cab Playlist', type: 'WEB APP • Music', text: 'A travel companion web app featuring the best riding-time banger songs, curated for cab rides, road trips and high-energy travel moments.', tags: ['JavaScript', 'HTML5', 'CSS3'], link: 'https://github.com/TanujWarwade/Cab-Playlist', demo: 'https://cab-playlist.vercel.app/', details: ['Curated playlists for cab and travel moods', 'Mood and genre based filtering', 'Responsive deployed web app'] },
  { number: '06', title: 'Grievance Root-Cause Intelligence and Repeat-Complaint Prevention', type: 'AI & NLP • Grievance Intelligence Platform', text: 'An AI-powered grievance intelligence platform designed to analyze public complaints, identify recurring issues, detect duplicate complaints, and discover root causes. It uses multilingual NLP and machine learning to improve complaint analysis and support data-driven decision-making.', tags: ['Python', 'Multilingual NLP', 'Machine Learning'], link: 'https://github.com/TanujWarwade/Grievance_Intelligence_Platform', demo: 'https://grievance-intelligence-frontend-seven.vercel.app/', details: ['Hindi and English complaint analysis', 'AI-based complaint classification', 'Duplicate and near-duplicate complaint detection', 'Root-cause analysis', 'Geospatial analytics dashboard', 'Complaint trend monitoring'] },
  { number: '07', title: 'Car Price Predictor', type: 'AI & ML • Predictive Analytics', text: 'A machine learning-based web application that predicts the estimated resale price of used cars based on vehicle-related features. The project demonstrates practical implementation of machine learning, data preprocessing, regression techniques, and predictive analytics.', tags: ['Python', 'Machine Learning', 'Regression'], link: 'https://github.com/TanujWarwade/car-price-predictor', demo: 'https://car-price-predictor-omega.vercel.app/', details: ['Estimated used car resale price prediction', 'Vehicle-related feature preprocessing', 'Regression-based predictive analytics', 'Interactive web application'] },
];
const caseStudies = {
  'MoodBeats': { problem: 'Regional music recommendation systems often miss the emotional meaning in Hindi, Hinglish and poetic lyrics. Users also describe moods naturally instead of choosing rigid genres.', solution: 'MoodBeats converts lyrics into clean NLP features, detects the user mood, and ranks Bollywood songs with a hybrid recommendation score.', features: ['Natural-language mood detection in English, Hindi and Hinglish', 'Seven moods: Happy, Sad, Romantic, Calm, Energetic, Motivational and Nostalgic', 'TF-IDF lyric similarity with cosine similarity ranking', 'In-web playback, song search, filters and “More Like This” discovery', 'Like, save, dislike and play feedback for personalization'], approach: '12-step lyric preprocessing → emotional lexicon scoring → TF-IDF vectorization → cosine similarity → hybrid ranking → personalized feedback adjustment', outcome: 'A production-ready recommendation workflow built on a 24,000+ song Bollywood dataset, enabling richer lyrical coverage and more diverse recommendations.' },
  'Monsoon Prediction System': { problem: 'Farmers and local planners need block- and panchayat-level monsoon onset, break and heavy-rain signals instead of broad regional forecasts.', solution: 'MonsoonMitra turns climate signals and downscaled weather data into actionable hyperlocal forecasts, risk maps and bilingual crop advisories.', features: ['Onset probability, break risk, heavy-rain risk and rainfall anomaly dashboard', '7, 14, 21 and 30-day forecast horizons', 'State → district → block → gram panchayat location selector', 'Leaflet risk map with onset, break and overall-risk layers', 'Crop advisory engine for soybean, paddy, cotton, maize, pulses and wheat', 'ENSO, IOD, MJO and INSAT-3D OLR climate-signal tracking'], approach: 'Climate data processing → probabilistic multi-horizon forecast → geospatial risk visualization → crop-stage rules → English/Hindi advisory and alerts', outcome: 'An AI-powered agricultural decision-support concept designed for early warnings and farm-level planning.' },
  'FairRide': { problem: 'Cab users often cannot understand how route distance, time and demand contribute to their final fare.', solution: 'FairRide makes the fare calculation transparent through route-aware estimates and a clear price breakdown.', features: ['Route-based fare estimation', 'Dynamic pricing logic', 'Transparent breakdown without hidden charges', 'Rider-focused responsive interface'], approach: 'Input validation → route and distance calculation → pricing rules → clear fare presentation', outcome: 'A practical mobility product concept focused on trust between riders and drivers.' },
  'Krishi-Cart': { problem: 'Farmers can lose margin when intermediaries separate them from buyers and when crop pricing information is unclear.', solution: 'Krishi-Cart connects farmers directly with buyers and adds data-driven crop-price recommendations.', features: ['Farmer-to-buyer marketplace', 'Crop listing and discovery flow', 'ML-assisted crop price recommendation', 'Secure transaction-oriented architecture'], approach: 'Product listing → marketplace search → recommendation logic → backend data layer → transaction workflow', outcome: 'An AI and full-stack agri-commerce concept for more direct, informed selling.' },
  'Cab Playlist': { problem: 'Passengers want the best riding-time banger songs ready for cab rides and road trips instead of searching mid-journey.', solution: 'Cab Playlist creates a quick visual way to discover the best riding-time banger playlists by mood and genre.', features: ['Best riding-time banger song playlists', 'Cab ride and road-trip mood curation', 'Mood and genre playlist filtering', 'Interactive music player controls', 'Responsive animated interface', 'Deployed Vite web experience'], approach: 'React component UI → playlist state → filter controls → player interactions → responsive styling', outcome: 'A high-energy travel companion that starts every cab ride with the right banger playlist.' },
  'Grievance Root-Cause Intelligence and Repeat-Complaint Prevention': { problem: 'Public grievance systems receive large volumes of complaints across languages, making it difficult to spot recurring issues, duplicate submissions, and underlying root causes.', solution: 'An AI-powered grievance intelligence platform that uses multilingual NLP and machine learning to analyze complaints, detect duplicates, and surface root causes and trends.', features: ['Hindi and English complaint analysis', 'AI-based complaint classification', 'Duplicate and near-duplicate complaint detection', 'Root-cause analysis', 'Geospatial analytics dashboard', 'Complaint trend monitoring'], approach: 'Multilingual text preprocessing → AI-based complaint classification → duplicate & near-duplicate detection → root-cause & geospatial trend analytics', outcome: 'Supports data-driven decision-making and repeat-complaint prevention through structured NLP and ML analysis.' },
  'Car Price Predictor': { problem: 'Estimating a fair resale value for a used car is difficult without systematically accounting for vehicle-related features.', solution: 'A machine learning-based web application that processes vehicle-related features and applies regression techniques to predict estimated resale prices.', features: ['Used car resale price estimation from vehicle-related features', 'Structured data preprocessing pipeline', 'Regression-based predictive modeling', 'Web interface for interactive predictions'], approach: 'Vehicle feature input → data preprocessing → regression model inference → estimated resale price output', outcome: 'Demonstrates practical implementation of machine learning, data preprocessing, regression techniques, and predictive analytics.' }
};
const skills = ['Python', 'C++', 'C Language', 'HTML5', 'CSS3', 'SQL', 'Machine Learning', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Git & GitHub', 'Data Analysis', 'Data Visualization', 'OOP', 'DBMS', 'Operating Systems'];
const certificates = [
  ['Introduction to Machine Learning', 'NPTEL (IIT Kharagpur)', 'nptel-introduction-to-machine-learning.png'],
  ['Machine Learning & AI Internship', 'Skill Nexis', 'skillnexis-ml-ai-internship.pdf'],
  ['Python for Data Science', 'NPTEL', 'python-for-data-science-certificate.pdf'],
  ['Python Fundamentals', 'OnWingspan', 'python-fundamentals.pdf'],
  ['DSA in C++', 'Scaler', 'dsa-in-cpp.pdf'],
  ['Deloitte Data Analyst', 'Deloitte', 'deloitte-data-analyst.pdf'],
  ['TATA Job Simulation', 'Tata Consultancy Services', 'tata-job-simulation.pdf'],
  ['AWS DevOps Engineer', 'OnWingspan', 'aws-devops-certificate.pdf'],
  ['C++ Essentials 1', 'Cisco Networking Academy', 'c-essentials-1-certificate.pdf'],
  ['JavaScript Essentials 1', 'Cisco Networking Academy', 'misc-certificate-1.pdf'],
  ['HTML Essentials', 'Cisco Networking Academy', 'html-essentials-certificate.pdf'],
  ['CSS Essentials', 'Cisco Networking Academy', 'css-essentials-certificate.pdf'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => { const timer = setTimeout(() => setIsLoading(false), 3000); return () => clearTimeout(timer); }, []);
  const [connectOpen, setConnectOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pageProgress, setPageProgress] = useState(0);
  useEffect(() => {
    const updateScroll = () => {
      setScrollProgress(Math.min(window.scrollY / 650, 1));
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setPageProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <div className={darkMode ? 'site-shell dark' : 'site-shell'}>{isLoading && <div className="loading-screen"><div className="loader-center"><div className="loader-tw">TW</div><div className="loader-mark"><i></i><i></i><i></i><i></i><i></i></div><p>LOADING EXPERIENCE</p></div></div>}<div className="scroll-progress" style={{ transform: `scaleX(${pageProgress})` }} />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Tanuj Warwade home"><span>TANUJ&apos;S</span><span>PORTFOLIO</span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation"><a href="#about" onClick={closeMenu}>About</a><a href="#education" onClick={closeMenu}>Education</a><a href="#work" onClick={closeMenu}>Work</a><a href="#certifications" onClick={closeMenu}>Credentials</a><a href="#contact" onClick={closeMenu}>Contact</a></nav>
      <div className="header-actions"><button className="dark-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle dark mode">{darkMode ? <Sun size={15} /> : <Moon size={15} />} <span>{darkMode ? 'Light' : 'Dark'}</span></button><button className="connect-button" onClick={() => setConnectOpen(!connectOpen)} aria-expanded={connectOpen}>Connect <span>+</span></button><a className="resume-link" href="/Tanuj_Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a></div>
      {connectOpen && <div className="connect-popover"><p>FIND ME ONLINE</p><a href="https://www.linkedin.com/in/tanuj-warwade-4351152b6/" target="_blank" rel="noreferrer"><AtSign size={17} /> LinkedIn <ArrowUpRight size={15} /></a><a href="https://github.com/TanujWarwade" target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub <ArrowUpRight size={15} /></a><a href="mailto:tanujwarwade17@gmail.com"><Mail size={17} /> Email <ArrowUpRight size={15} /></a></div>}
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
    </header>
    <main>
      <section id="home" className="hero-section"><div className="hero-title-wrap"><div className="hero-name"><p>AI &amp; ML ENGINEER / BUILDER</p><h1>TANUJ<br /><em>WARWADE</em></h1></div><div className="hero-portrait" style={{ opacity: 1 - scrollProgress * 0.68, '--scroll-progress': scrollProgress }}><img src="/tanuj-transparent.png" alt="Tanuj Warwade" /></div></div><div className="hero-foot"><p>An AI &amp; ML engineer in the making—turning data, code and curiosity into useful digital products.</p><a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDownRight size={30} /></a></div></section>
      <section id="about" className="intro-section ruled-section"><p className="eyebrow">01 / INTRODUCTION</p><div className="intro-grid"><h2>I MAKE IDEAS<br /><span>WORK <em>IN THE REAL WORLD.</em></span></h2><div className="intro-copy"><p>I am Tanuj Warwade, an Artificial Intelligence &amp; Machine Learning undergraduate with a bias for building. I enjoy moving from raw data and early concepts to clear, usable experiences.</p><a className="text-link" href="/Tanuj_Resume.pdf" target="_blank" rel="noreferrer">Read my profile <ArrowUpRight size={16} /></a></div></div><div className="stats-row"><div><strong>07<span>+</span></strong><small>Projects built</small></div><div><strong>12<span>+</span></strong><small>Credentials earned</small></div><div><strong>2024</strong><small>Started B.Tech AIML</small></div></div></section>
      <section id="education" className="education ruled-section"><div className="section-heading"><p className="eyebrow">02 / EDUCATION</p><p>A growing foundation in machine intelligence, software engineering and analytical thinking.</p></div><div className="education-list"><article><span>2024 — 2028</span><div><p>BACHELOR'S DEGREE</p><h3>B.Tech in AI &amp; Machine Learning</h3><h4>Bansal Institute of Science &amp; Technology, Bhopal</h4></div><strong>CGPA: 6.7<small>Up to 4th Semester</small></strong></article><article><span>2023 — 2024</span><div><p>HIGHER SECONDARY / PCM</p><h3>Class XII</h3><h4>Govt. Excellence School, Pandhurna, MP</h4></div><strong>68<small>Percent</small></strong></article><article><span>2021 — 2022</span><div><p>HIGH SCHOOL</p><h3>Class X</h3><h4>Govt. High School, Chichanda, MP</h4></div><strong>73<small>Percent</small></strong></article></div></section>
      <section id="work" className="work-section ruled-section"><div className="section-heading"><p className="eyebrow">03 / SELECTED WORK</p><p>Concepts transformed into purposeful, well-crafted systems.</p></div><div className="project-list">{projects.map(project => <article className="project" role="button" tabIndex={0} onClick={() => setSelectedProject(project)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedProject(project); } }} key={project.number}><span className="project-number">{project.number}</span><div className="project-main"><p>{project.type}</p><h3>{project.title}</h3></div><p className="project-description">{project.text}</p><div className="project-end"><div className="project-end-meta"><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links" onClick={(e) => e.stopPropagation()}><a href={project.link} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>{project.demo && <a className="live-demo" href={project.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={13} /></a>}</div></div><ArrowUpRight size={25} /></div></article>)}</div></section>
      <section id="capabilities" className="capabilities ruled-section"><p className="eyebrow">04 / CAPABILITIES</p><div className="capability-head"><h2>LEARNING FAST.<br /><em>MAKING IT COUNT.</em></h2><p>My toolkit spans analysis, engineering and interface craft—always in service of a clear outcome.</p></div><div className="skill-cloud">{skills.map((skill, index) => <span key={skill} className={`skill skill-${index % 4}`}>{skill}</span>)}</div></section>
      <section id="certifications" className="credentials ruled-section"><div className="section-heading"><p className="eyebrow">05 / CREDENTIALS</p><p>Click any credential to see the original certificate.</p></div><div className="certificate-grid">{certificates.map(([name, issuer, file], index) => <a href={`/certificates/${file}`} target="_blank" rel="noreferrer" className="certificate" key={name}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{name}</h3><p>{issuer}</p></div><ArrowUpRight size={19} /></a>)}</div></section>
      <section id="contact" className="contact-section"><p className="eyebrow">06 / GET IN TOUCH</p><div className="contact-main"><h2>LET'S MAKE<br /><em>AN IMPACT.</em></h2><p>I’m open to internships, collaborations and practical AI ideas. If you have one, let’s talk.</p></div><div className="contact-bottom"><a className="email-cta" href="mailto:tanujwarwade17@gmail.com">tanujwarwade17@gmail.com <ArrowUpRight size={21} /></a><div className="contact-socials"><a href="https://github.com/TanujWarwade" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.18 3.2-1.18.63 1.59.23 2.77.11 3.06.75.81 1.2 1.84 1.2 3.1 0 4.42-2.69 5.4-5.25 5.68.41.35.77 1.04.77 2.1 0 1.52-.01 2.75-.01 3.12 0 .3.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg><span>GitHub</span><ArrowUpRight size={14} /></a><a href="https://www.linkedin.com/in/tanuj-warwade-4351152b6/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2.03 2.03 0 1 0 5.25 7.06 2.03 2.03 0 0 0 5.25 3ZM20.44 13.41c0-3.46-1.84-5.07-4.3-5.07-1.98 0-2.87 1.09-3.36 1.85V8.5H9.4V20h3.38v-5.7c0-1.5.28-2.95 2.14-2.95 1.84 0 1.86 1.72 1.86 3.05V20h3.38l.28-6.59Z" /></svg><span>LinkedIn</span><ArrowUpRight size={14} /></a></div></div></section>
    </main>
    <>{selectedProject && <div className="project-modal-backdrop" onClick={() => setSelectedProject(null)}><article className="project-modal" onClick={event => event.stopPropagation()}><button className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={22} /></button><p className="eyebrow">{selectedProject.number} / PROJECT DETAIL</p><h2>{selectedProject.title}</h2><p className="project-modal-type">{selectedProject.type}</p><p className="project-modal-copy">{selectedProject.text}</p><div className="case-study-grid"><div><p className="case-label">THE PROBLEM</p><p>{caseStudies[selectedProject.title].problem}</p></div><div><p className="case-label">THE SOLUTION</p><p>{caseStudies[selectedProject.title].solution}</p></div></div><div className="case-study-block"><p className="case-label">KEY FEATURES</p><ul>{caseStudies[selectedProject.title].features.map(feature => <li key={feature}>{feature}</li>)}</ul></div><div className="case-study-block"><p className="case-label">HOW IT WORKS</p><p>{caseStudies[selectedProject.title].approach}</p></div><div className="case-study-block"><p className="case-label">OUTCOME</p><p>{caseStudies[selectedProject.title].outcome}</p></div><div className="project-modal-tags">{selectedProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-modal-actions"><a href={selectedProject.link} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>{selectedProject.demo && <a className="live-demo" href={selectedProject.demo} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={15} /></a>}</div></article></div>}</><footer><div className="footer-top"><div className="footer-signature"><p>TANUJ&apos;S PORTFOLIO</p><span>AI &amp; ML STUDENT / BHOPAL, INDIA</span></div></div><div className="footer-bottom"><span>© 2026 TANUJ WARWADE. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </div>;
}
export default App;


































