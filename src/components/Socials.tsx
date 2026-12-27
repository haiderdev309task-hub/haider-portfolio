import { FolderGit2, Mail, MessageCircle } from 'lucide-react'
import { site } from '../data/site'
export const contacts = [
  { name: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { name: 'WhatsApp', value: site.phone, href: site.whatsapp, Icon: MessageCircle },
  { name: 'GitHub', value: 'haiderbyt3-max', href: site.github, Icon: FolderGit2 },
]
export const ext = (href: string) => href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
export default function Socials({ labels = false }) {
  return <div className="flex flex-wrap gap-4">{contacts.map(({ name, href, Icon }) =>
    <a key={name} href={href} {...ext(href)} aria-label={name} title={name} className="inline-flex items-center gap-2 py-2 hover:text-accent"><Icon size={18} />{labels && name}</a>)}</div>
}
