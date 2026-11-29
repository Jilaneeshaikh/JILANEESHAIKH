import './skills.css';
import { Layers3 } from 'lucide-react';
import { skillsData } from './skills.data';
export default function SkillsPage(){return <div className="container page-shell"><header className="page-intro"><span className="eyebrow">TOOLKIT / SKILLS</span><h1>Skills & technologies</h1><p>Tools and concepts explored across projects, experiments and practical learning.</p></header><div className="page-grid">{Object.entries(skillsData).map(([group,items])=><article className="page-card skill-card" key={group}><div className="skill-card-head"><Layers3 size={19}/><h3>{group}</h3></div><div className="skill-tags">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></div>}
