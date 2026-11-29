import { SiteLayout } from './shared/SiteLayout';
import HomePage from './pages/home/HomePage';
import ProfilePage from './pages/profile/ProfilePage';
import SkillsPage from './pages/skills/SkillsPage';
import ExperiencePage from './pages/experience/ExperiencePage';
import CertificationsPage from './pages/certifications/CertificationsPage';
import WritingPage from './pages/writing/WritingPage';
import ContactPage from './pages/contact/ContactPage';
import ProjectsPage from './features/projects/ProjectsPage';
import ProjectDetailPage from './features/projects/ProjectDetailPage';

function CurrentPage() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return <HomePage />;
  if (path === '/profile') return <ProfilePage />;
  if (path === '/skills') return <SkillsPage />;
  if (path === '/experience') return <ExperiencePage />;
  if (path === '/certifications') return <CertificationsPage />;
  if (path === '/projects') return <ProjectsPage />;
  if (path.startsWith('/projects/')) return <ProjectDetailPage projectId={decodeURIComponent(path.slice('/projects/'.length))} />;
  if (path === '/writing') return <WritingPage />;
  if (path === '/contact') return <ContactPage />;
  return <div className="container page-shell"><header className="page-intro"><span className="eyebrow">404 / NOT FOUND</span><h1>Page not found</h1><p>The page may have moved. Return to the portfolio home page.</p><a className="button button-primary" href="/">Back home</a></header></div>;
}

export default function App() {
  return <SiteLayout><CurrentPage /></SiteLayout>;
}
