export { EMAIL, ADDRESS, LINKS } from './site/config.js'
const P = {
  TikTok: <path d="M14 3v12a4 4 0 1 1-4-4m4-8c0 3 2.5 5 5.5 5" />,
  GitHub: <path d="M9 21v-3c-4 1-4-2-6-2m12 5v-4c0-1 0-2-1-2 3-.4 6-1.5 6-6 0-1.3-.5-2.5-1.3-3.4.3-1 .2-2.2-.2-3.1 0 0-1-.3-3.5 1.3a12 12 0 0 0-6 0C6.5 2.2 5.500 2.500 5.500 2.500c-.4.900-.5 2.100-.2 3.100C4.500 6.500 4 7.700 4 9c0 4.500 3 5.600 6 6-1 0-1 1-1 2" />,
  LinkedIn: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 11v6M8 7.500v.100M12 17v-6m0 2.500c0-3.500 5-3.500 5 0V17" /></>,
}
export const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true">{P[name]}</svg>
