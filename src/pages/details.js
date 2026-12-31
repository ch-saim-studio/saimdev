import projects from '../work/data.js'

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// What each project shows. Add a "why" sentence in your own words to any of them.
export const DETAILS = {
  'punjab-by-saim': { points: ['Sections for academics, admissions, events and gallery', 'Admission enquiry button', 'Link to the Campus Quest game'], why: '' },
  'punjab-ai': { points: ['Questions in English, Urdu or Roman Urdu', 'Quick prompts for code, translation and notes', 'Chat history stored in the browser'], why: '' },
  'shaheen-school-app': { points: ['Pages for academics, admissions, teachers and exams', 'Student portal and management entry points'], why: '' },
  'edu-spark': { points: ['Notes and textbooks for classes 9 to 12', 'Past papers and MCQ tests', 'Search for study resources'], why: '' },
  'campus-quest-game': { points: ['3D campus world built around PGC Hasilpur', 'Start a new game or continue saved progress'], why: '' },
  veyrona: { points: ['Shop categories for men, women, accessories and footwear', 'Wishlist and cart'], why: '' },
  'shaheen-traders': { points: ['T-shirts, hoodies, pants and shoes', 'Product search and cart', 'Sign in'], why: '' },
  'virtual-science-lab': { points: ['Physics and chemistry labs', 'Interactive experiments with live results', 'Search experiments and topics'], why: '' },
  'skill-link': { points: ['Planned: connect local businesses with students and freelancers', 'Currently a design preview'], why: '' },
}
export const PROJECTS = projects.map((p) => ({ ...p, slug: slug(p.name) }))
