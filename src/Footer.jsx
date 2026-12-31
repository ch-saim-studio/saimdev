import { footerHTML } from './site/footer.js'

export default function Footer() {
  return <footer className="ft" dangerouslySetInnerHTML={{ __html: footerHTML() }} />
}
