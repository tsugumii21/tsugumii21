export const links = {
  "Portfolio": "https://allendelvalle.vercel.app/",
  "GitHub": "https://github.com/tsugumii21?tab=repositories",
  "LinkedIn": "https://www.linkedin.com/in/allen-del-valle-765a57381/",
  "Facebook": "https://web.facebook.com/tsugumii021/",
  "Email": "mailto:allendelvalle016@gmail.com"
}

export const bio = [
  "I’m Allen P. Del Valle, a full-stack web and mobile developer, AI enthusiast, and BSIT student at Bicol University.",
  "I build responsive websites and cross-platform apps, with a focus on thoughtful design, offline access, and practical AI integration."
]

export const capabilities = [
  ["Mobile app development","I design cross-platform apps with intuitive navigation and offline support."],
  ["Web design & development","I build responsive websites and full-stack apps, from the interface to the workflows behind it."],
  ["AI integration","I integrate natural-language search, document processing, and AI assistance into apps."],
  ["Backend & database development","I design databases, build APIs, and keep data in sync across web and mobile apps."]
]

export const invitation = "Let’s talk over coffee."
export const availability = "Open to collaborations, jobs and internships."

export const awards = [
  {
    project: 'Pieces of Home',
    short: 'NASA Space Apps 2026',
    caption: ['Grand Champion · Legazpi City', 'Global Nominee'],
    event: 'NASA Space Apps Challenge 2026',
    result: 'Grand Champion · Global Nominee',
    lines: [
      'Hackstreet Boys won in Legazpi City with Pieces',
      'of Home. We also won the “Abandoned but Not',
      'Forgotten” challenge and five special awards.'
    ],
    honors: 'Most Creative, Highest Impact, Most Relevant, Highest Validity and Best Space Heritage Storytelling'
  },
  {
    project: 'SARO',
    short: 'Ibalong Hackathon 2026',
    caption: ['Third place out of 35 teams', 'Bantong Award'],
    event: 'Ibalong Festival Hackathon 2026',
    result: 'Third place · Bantong Award',
    lines: [
      'Our team placed third among 35 teams with SARO',
      'in the Heroes of Innovation Challenge in Legazpi City.'
    ]
  }
]

export const projects = [
  {
    "name": "sukli",
    "summary": "Cashiers can record payments and print receipts over Bluetooth while offline. Sales sync on reconnect. Owners manage menus, staff and refunds, and export PDF or Excel reports.",
    "title": "Sukli POS",
    "tech": "Flutter · Riverpod · Isar · Supabase",
    "full": "Flutter 3.x · Dart 3 · Flutter Riverpod · GoRouter · Isar Community · Supabase PostgreSQL · Supabase Auth · ESC/POS Bluetooth printing",
    "label": "Visit portfolio",
    "url": "https://allendelvalle.vercel.app/",
    "detail": "Cashiers can customize orders, void items and reprint receipts."
  },
  {
    "name": "bu-gwa",
    "summary": "Bicol University students can import grades, calculate GWA and simulate future semesters. They can check scholarship requirements and estimate their standing for Latin honors.",
    "title": "BU GWA Calculator & Evaluator",
    "tech": "React · TypeScript · Zustand · Gemini API",
    "full": "React 19 · TypeScript · Vite · Zustand · Web Storage · Google Gemini API · Cloudflare Workers · PDF.js · pdf-lib · Tesseract.js · ONNX Runtime Web",
    "label": "Open calculator",
    "url": "https://tsugumii21.github.io/bu-gwa-calculator-evaluator/",
    "detail": "The academic guide draws on the student handbook. Students can scan notes, extract text, organize PDFs and remove image backgrounds. Estimates are unofficial."
  },
  {
    "name": "merkadogo",
    "summary": "Shoppers at Ligao City Public Market can find open stalls by product and compare walking routes. Aling Suki answers questions in English and Tagalog.",
    "title": "MerkadoGo",
    "tech": "Flutter · Riverpod · Firebase · Gemini API",
    "full": "Flutter · Dart 3 · Flutter Riverpod · GoRouter · Firebase Authentication · Cloud Firestore · Firebase Hosting · Google Gemini API · Cloudinary · SVG Maps & A* Pathfinding",
    "label": "Visit portfolio",
    "url": "https://allendelvalle.vercel.app/",
    "detail": "Our capstone includes favorites and directions from a gate or another stall. Market staff manage vendor photos, hours and map assignments."
  },
  {
    "name": "pieces-of-home",
    "summary": "Up to four players explore NASA landing sites on the Moon and Mars, deliver a father’s letters and learn how to finish his robot, Milo.",
    "title": "Pieces of Home",
    "tech": "TypeScript · Three.js · Svelte · Workers",
    "full": "TypeScript · Three.js · Svelte · Cloudflare Workers · Durable Objects · Web Audio API",
    "label": "Play the game",
    "url": "https://piecesofhome.pages.dev/",
    "detail": "Our 3D browser game supports solo play, private co-op, gamepads, subtitles and read-aloud. I worked on the front end and sound with Hackstreet Boys."
  },
  {
    "name": "saro",
    "summary": "Legazpi City residents can report hazards with photos and a location, track the response and dispute or confirm a fix. SARO routes each case to the right city office.",
    "title": "SARO",
    "tech": "React · React Native · Supabase · Leaflet",
    "full": "React (Web) · React Native (Mobile) · Supabase · Leaflet · AI Chatbot",
    "label": "Open resident portal",
    "url": "https://saro-resident.vercel.app/",
    "detail": "A reporting assistant guides residents. Dispatchers can review AI summaries, flood zones and Mayon hazard maps."
  }
]

export const skills = [
  ['Languages & web basics', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Python', 'Dart', 'Kotlin', 'PHP'],
  ['Web & mobile', 'Android', 'Flutter', 'React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Framer Motion'],
  ['Backend & database', 'Node.js', 'MySQL', 'PostgreSQL', 'Firebase', 'Supabase', 'XAMPP'],
  ['Development tools', 'npm', 'VS Code', 'Vite', 'Git', 'GitHub'],
  ['AI tools', 'Antigravity', 'ChatGPT', 'Claude'],
  ['Design & notes', 'Figma', 'Canva', 'Photoshop', 'Obsidian']
]

export const contacts = [
  ['Portfolio', new URL(links.Portfolio).hostname],
  ['LinkedIn', 'Allen P. Del Valle'],
  ['GitHub', '@tsugumii21'],
  ['Facebook', '@tsugumii021'],
  ['Email', links.Email.slice(7)]
]
