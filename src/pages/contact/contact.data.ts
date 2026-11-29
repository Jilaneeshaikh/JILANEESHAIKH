import { siteConfig } from '../../config/site';
export const contactMethods = [
  { label: 'WhatsApp', value: siteConfig.whatsapp, href: siteConfig.whatsapp ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, '')}` : '', detail: 'Start a WhatsApp conversation' },
  { label: 'Phone', value: siteConfig.phone, href: siteConfig.phone ? `tel:${siteConfig.phone}` : '', detail: 'Call directly' },
  { label: 'Email', value: siteConfig.email, href: siteConfig.email ? `mailto:${siteConfig.email}` : '', detail: 'Send an email' },
  { label: 'LinkedIn', value: siteConfig.social.linkedin, href: siteConfig.social.linkedin, detail: 'Professional connection' },
  { label: 'GitHub', value: siteConfig.social.github, href: siteConfig.social.github, detail: 'Explore repositories' },
].filter((item) => item.value && item.href);
