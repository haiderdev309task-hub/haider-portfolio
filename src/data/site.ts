export const site = {
  github: 'https://github.com/haiderbyt3-max',
  email: 'behappy03ftm@gmail.com',
  available: false, // set true to show the "Available for work" badge
  phone: '03237585103',
  whatsapp: 'https://wa.me/923237585103',
}
export const nav = ['home', 'about', 'skills', 'projects', 'journey', 'contact']
// Paste each repository URL into `repo`. While empty, the button opens your GitHub profile.
export const projects = [
  ['Python Port Scanner', 'Checks which TCP ports are open on a host you are allowed to test.', 'Python,Sockets', ':22  :80  :443'],
  ['Password Strength Checker', 'Rates a password by length and character variety.', 'Python,Security basics', '▮▮▮▯'],
  ['Password Generator', 'Creates random passwords to your chosen length.', 'Python,Randomness', 'x7#Qp9!m'],
  ['File Hash Generator', 'Produces a file’s hash to compare against a trusted value.', 'Python,Hashing', 'a3f5…9c1e'],
  ['IP Address Analyzer', 'Breaks down an IP address and its type.', 'Python,Networking', '10.0.0.0/24'],
  ['File Integrity Checker', 'Compares file hashes over time to spot changes.', 'Python,Hashing', 'a ≠ b'],
  ['Network Scanner', 'Lists active devices on a network you own or may test.', 'Python,Networking', '◉ ○ ◉ ○'],
  ['Log Analyzer', 'Reads log files and surfaces unusual entries.', 'Python,Log analysis', '200 200 401'],
  ['Phishing URL Detector', 'Flags warning signs in a web address.', 'Python,URL analysis', 'paypa1.com'],
  ['Brute Force Attack Simulator', 'A defensive demonstration of why strong passwords and lockouts matter.', 'Python,Defensive demo', '0000 → 🔒'],
  ['Python Honeypot', 'A decoy service that records connection attempts in a lab.', 'Python,Sockets,Logging', '>_'],
].map(([title, text, tags, mark]) => ({ title, text, tags: tags.split(','), mark, repo: '' }))
export const skills = {
  Programming: ['Python', 'HTML', 'CSS', 'JavaScript'],
  Cybersecurity: ['Network scanning', 'Log analysis', 'Phishing URL analysis', 'File integrity monitoring', 'Ethical security fundamentals'],
  Tools: ['Git', 'GitHub', 'Linux', 'Windows', 'VS Code'],
}
export const journey = [
  ['Learning Python', 'Core syntax, scripting and automating small tasks.'],
  ['Linux and networking', 'Getting comfortable in the terminal and understanding how machines talk.'],
  ['Cybersecurity fundamentals', 'Studying ethical practice: test only what you have permission to test.'],
  ['Practical projects', 'Turning each topic into a working tool. This is self-directed learning, not employment.'],
  ['Where I’m heading', 'A professional role where I can keep growing in Python and cybersecurity.'],
]
export const websites = [
  { name: 'TECH ALI', url: 'https://techali3.vercel.app/', shot: '', text: 'An online store for mobile accessories in Pakistan, with product pages, a cart, checkout and WhatsApp support.', tags: ['Online store', 'Mobile accessories'] },
  { name: 'BU CREATOR', url: 'https://bucreator666.github.io/', shot: '', text: 'An online store for handmade bracelets, gajra bracelets and key rings, with a cart and ordering through WhatsApp.', tags: ['Online store', 'Handmade accessories'] },
] // To show a screenshot: put it in public/ and set shot, e.g. './techali.png'
