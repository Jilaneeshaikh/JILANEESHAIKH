import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import './contact.css';
import type { ReactNode } from 'react';
import { Mail, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { contactMethods } from './contact.data';
const icons:Record<string,ReactNode>={WhatsApp:<MessageCircle/>,Phone:<Phone/>,Email:<Mail/>,LinkedIn:<FaLinkedin/>,GitHub:<FaGithub/>};
export default function ContactPage(){return <div className="container page-shell"><header className="page-intro"><span className="eyebrow">GET IN TOUCH</span><h1>Let's build something useful.</h1><p>For opportunities, collaboration or questions about a project, choose a contact method below.</p></header><div className="page-grid">{contactMethods.map(item=><a className="page-card contact-method" href={item.href} target={item.label==='LinkedIn'||item.label==='GitHub'?'_blank':undefined} rel="noreferrer" key={item.label}><div className="contact-icon">{icons[item.label]||<ExternalLink/>}</div><h3>{item.label}</h3><p>{item.detail}</p><span className="contact-value">{item.label==='Email'?item.value:item.label==='Phone'?item.value:'Open '+item.label} <ExternalLink size={14}/></span></a>)}</div><p className="section-note">To add or update contact details, edit <code>src/config/site.ts</code>. Empty phone or WhatsApp fields are automatically hidden.</p></div>}
