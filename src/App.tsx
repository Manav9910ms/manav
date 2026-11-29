import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, FileImage, FileText, Maximize2, Menu, X } from 'lucide-react';

const imageUrl = 'https://raw.githubusercontent.com/Manav9910ms/manav/main/exam.png';

export default function App() {
  const [active, setActive] = useState<'pdf' | 'image'>('pdf');
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#top" aria-label="M World home"><span className="brand-mark">M.</span><span>M WORLD<span className="brand-muted"> / FILES</span></span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'}><a href="#documents" onClick={() => setMenuOpen(false)}>Documents</a><a href="#image" onClick={() => setMenuOpen(false)}>Image</a><a href="https://github.com/Manav9910ms/manav" target="_blank" rel="noreferrer">Repository <ArrowUpRight size={14}/></a></nav>
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <section className="hero" id="top"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> M WORLD / PERSONAL FILE SPACE <span className="eyebrow-line"/></div><h1>Everything<br/><em>in one view.</em></h1><p>A simple, focused space to preview and download your exam files — PDF and image, together in one place.</p><a className="primary-btn" href="#documents">Explore files <ArrowDownToLine size={16}/></a></div><div className="hero-art" aria-hidden="true"><div className="orb orb-one"/><div className="orb orb-two"/><div className="art-card"><div className="art-top"><span/><span/><span/></div><div className="art-lines"><i/><i/><i/><i/></div><div className="art-stamp">M<span>.</span></div></div><div className="float-chip chip-pdf"><FileText size={17}/> PDF FILE</div><div className="float-chip chip-img"><FileImage size={17}/> IMAGE</div></div></section>
    <section className="files-section" id="documents"><div className="section-heading"><div><div className="eyebrow">M WORLD LIBRARY / 02 ITEMS</div><h2>Your files</h2></div><span className="section-note">Choose a file to preview</span></div>
      <div className="workspace"><aside className="file-list"><button className={active === 'pdf' ? 'file-item selected' : 'file-item'} onClick={() => setActive('pdf')}><span className="file-icon pdf-icon"><FileText/></span><span className="file-meta"><b>exam.pdf</b><small>PDF document · 28 KB</small></span><span className="file-arrow">↗</span></button><button className={active === 'image' ? 'file-item selected' : 'file-item'} onClick={() => setActive('image')}><span className="file-icon image-icon"><FileImage/></span><span className="file-meta"><b>exam.png</b><small>PNG image · 1.68 MB</small></span><span className="file-arrow">↗</span></button><div className="storage-note"><span className="storage-dot"/> Files hosted in the M World repository</div></aside>
      <section className="viewer" id="image"><div className="viewer-head"><div><span className="viewer-label">FILE PREVIEW</span><h3>{active === 'pdf' ? 'exam.pdf' : 'exam.png'}</h3></div><div className="viewer-actions"><a className="icon-action" href={active === 'pdf' ? '/exam.pdf' : imageUrl} target="_blank" rel="noreferrer" aria-label="Open in new tab"><Maximize2 size={16}/></a><a className="download-btn" href={active === 'pdf' ? '/exam.pdf' : imageUrl} download={active === 'pdf' ? 'exam.pdf' : 'exam.png'}><ArrowDownToLine size={15}/> Download</a></div></div><div className={active === 'pdf' ? 'preview preview-pdf' : 'preview preview-image'}>{active === 'pdf' ? <iframe title="Exam PDF preview" src="/exam.pdf#toolbar=1&navpanes=0&view=FitH"/> : <img src={imageUrl} alt="Exam image preview"/>}</div></section></div>
    </section>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">M.</span> M WORLD</a><span>A little space for your files.</span><span>© {new Date().getFullYear()} M World</span></footer>
  </main>;
}
