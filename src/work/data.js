import punjab from './punjab.webp'; import punjabS from './punjab-s.webp'
import ai from './ai.webp'; import aiS from './ai-s.webp'
import shaheen from './shaheen.webp'; import shaheenS from './shaheen-s.webp'
import edu from './eduspark.webp'; import eduS from './eduspark-s.webp'
import game from './game.webp'; import gameS from './game-s.webp'
import veyrona from './veyrona.webp'; import veyronaS from './veyrona-s.webp'
import traders from './traders.webp'; import tradersS from './traders-s.webp'
import lab from './lab.webp'; import labS from './lab-s.webp'
import skill from './skill.webp'; import skillS from './skill-s.webp'

// Fill in url and tech for each project. Empty values are never guessed.
export default [
  { name: 'Punjab by Saim', img: punjab, thumb: punjabS, url: 'https://punjab-by-saim.pages.dev', tech: ['TypeScript', 'Supabase'],
    text: 'An independent, student-created digital campus project for Punjab Group of Colleges, Hasilpur. Not the official college website.' },
  { name: 'Punjab AI', img: ai, thumb: aiS, url: 'https://punjab-ai2.pages.dev', tech: ['TypeScript', 'API integration'],
    text: 'A chat interface for asking questions in English, Urdu or Roman Urdu.' },
  { name: 'Shaheen School App', img: shaheen, thumb: shaheenS, url: 'https://shaheen-school-795.pages.dev', tech: ['TypeScript', 'Supabase'],
    text: 'A school site for Shaheen Model Girls High School, covering academics, admissions, events and more.' },
  { name: 'Edu Spark', img: edu, thumb: eduS, url: '', tech: ['HTML', 'CSS', 'JavaScript'],
    text: 'Study resources for classes 9 to 12, including notes, textbooks, past papers and MCQ tests.' },
  { name: 'Campus Quest Game', img: game, thumb: gameS, url: 'https://ch-saim-studio.github.io/punj/', tech: ['HTML', 'Three.js', 'GLB models'],
    text: 'An independent student-made 3D open-world campus adventure honouring PGC Hasilpur. Not an official portal.' },
  { name: 'Veyrona', img: veyrona, thumb: veyronaS, url: 'https://veyrona-pk.lovable.app/', tech: [],
    text: 'An online fashion store concept for Pakistani men and women, with shop categories, a wishlist and a cart.' },
  { name: 'Shaheen Traders', img: traders, thumb: tradersS, url: 'https://shaheentrader.lovable.app', tech: [],
    text: 'A streetwear store for t-shirts, hoodies, pants and shoes, with search and a cart.' },
  { name: 'Virtual Science Lab', img: lab, thumb: labS, url: 'https://labproject2.lovable.app/', tech: [],
    text: 'A school software project with interactive physics and chemistry experiments you can run in the browser.' },
  { name: 'Skill Link', img: skill, thumb: skillS, url: '', tech: [], status: 'In progress',
    text: 'A freelancing platform I am building to connect local businesses with skilled students and freelancers in Pakistan.' },
]
