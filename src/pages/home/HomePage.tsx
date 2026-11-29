import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Code2, Mail, Sparkles, Workflow } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { siteConfig } from '../../config/site';
import { homeData } from './home.data';
import './home.css';
export default function HomePage() {
 return <div className="container page-shell home-page">
  <section className="hero home-hero">
   <motion.div className="hero-copy" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
    <div className="availability"><span className="pulse-dot"/>{homeData.kicker}</div><p className="hero-kicker">Hello, I'm</p>
    <h1>Jilanee <span>Shaikh</span></h1><h2>{homeData.headline}</h2><p className="hero-description">{homeData.intro}</p>
    <div className="hero-actions"><a className="button button-primary" href="/projects">Explore my work <ArrowRight size={17}/></a><a className="button button-secondary" href={siteConfig.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16}/></a></div>
    <div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><FaGithub size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin size={17}/> LinkedIn</a><a href={`mailto:${siteConfig.email}`}><Mail size={17}/> Email</a></div>
   </motion.div>
   <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.1}}><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="hero-core"><div className="core-icon"><Code2 size={48}/></div><span>BUILD · LEARN · SHIP</span><strong>Curiosity into<br/>working systems.</strong></div><div className="float-card float-card-top"><Sparkles size={17}/><span>Generative AI</span></div><div className="float-card float-card-bottom"><Workflow size={17}/><span>Automation</span></div><div className="visual-caption">A growing collection of real work</div></motion.div>
  </section>
  <section className="home-shortcuts"><a className="page-card" href="/profile"><span className="eyebrow">01 / PROFILE</span><h2>My professional profile</h2><p>Background, interests and professional direction.</p></a><a className="page-card" href="/projects"><span className="eyebrow">02 / PROJECTS</span><h2>Explore independent projects</h2><p>Project descriptions, repositories, demos and learning artifacts.</p></a><a className="page-card" href="/contact"><span className="eyebrow">03 / CONTACT</span><h2>Get in touch</h2><p>Contact options for collaboration and opportunities.</p></a></section>
 </div>;
}
