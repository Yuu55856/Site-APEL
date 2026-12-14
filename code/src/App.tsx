import { FormEvent, ReactNode, useEffect, useState } from 'react'
import logoApelPaysBasque from './assets/logo-apel-pays-basque.jpg'
import logoEmblemeDroite from './assets/logo-embleme-droite.jpg'
import paysBasqueCoastImage from './assets/pays-basque-coast.png'
import footerLogoApelPaysBasque from './imports/Apel-Logo-De_partement-2019_Blanc__1_-3.png'
import member01 from './assets/team/membre-01.jpg'
import member02 from './assets/team/membre-02.jpg'
import member03 from './assets/team/membre-03.jpg'
import member04 from './assets/team/membre-04.jpg'
import member05 from './assets/team/membre-05.jpg'
import member06 from './assets/team/membre-06.jpg'
import member07 from './assets/team/membre-07.jpg'
import member08 from './assets/team/membre-08.jpg'
import member09 from './assets/team/membre-09.jpg'
import member10 from './assets/team/membre-10.jpg'
import member11 from './assets/team/membre-11.jpg'

type Page =
  | 'home'
  | 'about'
  | 'missions'
  | 'news'
  | 'article'
  | 'contact'
  | 'login'
  | 'apel-dashboard'
  | 'apel-library'
  | 'apel-upload'
  | 'apel-ag'
  | 'apel-account'
  | 'admin-dashboard'
  | 'admin-accounts'
  | 'admin-library'
  | 'admin-received'
  | 'admin-ag'
  | 'admin-news'
  | 'admin-content'

type IconName =
  | 'arrow'
  | 'book'
  | 'calendar'
  | 'chevron'
  | 'download'
  | 'edit'
  | 'file'
  | 'heart'
  | 'home'
  | 'info'
  | 'link'
  | 'lock'
  | 'mail'
  | 'menu'
  | 'people'
  | 'plus'
  | 'search'
  | 'send'
  | 'spark'
  | 'trash'
  | 'upload'
  | 'user'
  | 'x'

const missions = [
  { icon: 'people' as IconName, title: 'Représenter', text: 'Porter la voix des familles auprès des instances de l’enseignement catholique et civiles.' },
  { icon: 'info' as IconName, title: 'Informer', text: 'Relayer les ressources, les outils du mouvement et les actualités du monde de l’éducation.' },
  { icon: 'heart' as IconName, title: 'Accompagner', text: 'Conseiller les équipes APEL dans la vie et le développement de leur association.' },
  { icon: 'spark' as IconName, title: 'Former', text: 'Proposer des formations adaptées à chaque responsabilité associative.' },
  { icon: 'link' as IconName, title: 'Créer du lien', text: 'Favoriser les échanges et les rencontres entre les APEL du Pays Basque.' },
]

const news = [
  { date: 'À VENIR', title: 'Titre de l’actualité à venir', excerpt: 'Cet espace accueillera prochainement une actualité de l’APEL Pays Basque.' },
  { date: 'À VENIR', title: 'Une prochaine rencontre du réseau', excerpt: 'Un exemple temporaire pour présenter les futurs rendez-vous de l’association.' },
  { date: 'À VENIR', title: 'Des ressources pour les équipes', excerpt: 'Un emplacement réservé aux informations et outils utiles aux APEL locales.' },
]

const members = [
  { id: 0, photo: member03, name: 'Aurélie Truchelut', role: 'Présidente de l’APEL Pays Basque' },
  { id: 1, photo: member05, name: 'Karine Brocquevielle', role: 'Vice-Présidente de l’APEL' },
  { id: 2, photo: member09, name: 'Céline Sanchez', role: 'Trésorière' },
  { id: 3, photo: member08, name: 'Marianne Luquet', role: 'Vice-Trésorière' },
  { id: 4, photo: member02, name: 'Maider Mainfonds', role: 'Secrétaire' },
  { id: 5, photo: member10, name: 'Raphaëlle Parma', role: 'Vice-Secrétaire' },
  { id: 6, photo: member01, name: 'Zaia Babut', role: 'Membre du CA' },
  { id: 7, photo: member07, name: 'Lucie Etchevers', role: 'Membre du CA' },
  { id: 8, photo: member04, name: 'Vanessa Pourteau', role: 'Membre du CA' },
  { id: 9, photo: member06, name: 'Céline Badr-Kanaan', role: 'Membre du CA' },
  { id: 10, photo: member11, name: 'Alexandra Zimmermann', role: 'Membre du CA' },
].map((member) => ({
  ...member,
  label: `Portrait illustré de ${member.name}`,
}))

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5z" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5" /><path d="M5 21h14" /></>,
    edit: <><path d="m4 16-.8 4.8L8 20l11-11-4-4z" /><path d="m13.5 6.5 4 4" /></>,
    file: <><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v5h5M9 13h6M9 17h6" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></>,
    link: <><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2" /><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></>,
    spark: <><path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z" /></>,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14" /><path d="M10 11v6M14 11v6" /></>,
    upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M5 20h14" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    x: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function SocialIcon({ network }: { network: 'instagram' | 'facebook' }) {
  if (network === 'instagram') {
    return <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="social-dot" /></svg>
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14.5 8H18V3.5h-3.5C10.4 3.5 9 6.3 9 9v3H6v4.5h3V22h5v-5.5h3.4L18 12h-4V9.3c0-.9.3-1.3.5-1.3Z" /></svg>
}

function Logo({ compact = false, variant = 'pays-basque', officialMark = false }: { compact?: boolean; variant?: 'national' | 'pays-basque'; officialMark?: boolean }) {
  const isNational = variant === 'national'
  return (
    <div className={`logo logo-${variant}`} style={officialMark ? { width: 267 } : undefined} aria-label={`Emplacement pour le logo officiel de l’APEL ${isNational ? 'Nationale' : 'Pays Basque'}`}>
      <span style={{ backgroundColor: "rgba(255, 255, 255, 0)" }} className={`logo-mark ${officialMark ? 'official-logo-mark' : ''}`}>{officialMark ? <img className="opacity-[1]" src={footerLogoApelPaysBasque} alt="" /> : isNational ? 'A' : 'PB'}</span>
      {!officialMark && !compact && <span><strong>APEL</strong><small>{isNational ? 'Nationale' : 'Pays Basque'}</small></span>}
      {!officialMark && <span className="logo-tag">Logo officiel à intégrer</span>}
    </div>
  )
}

function Button({ children, onClick, variant = 'primary', icon }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'outline' | 'light' | 'text'; icon?: IconName }) {
  return <button className={`btn btn-${variant}`} onClick={onClick}>{children}{icon && <Icon name={icon} size={18} />}</button>
}

function PublicHeader({ page, go }: { page: Page; go: (page: Page) => void }) {
  const [open, setOpen] = useState(false)
  const links: [string, Page][] = [['Accueil', 'home'], ['Qui sommes-nous ?', 'about'], ['Nos missions', 'missions'], ['Actualités', 'news'], ['Contact', 'contact']]
  const navigate = (target: Page) => { go(target); setOpen(false) }
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="logo-button header-logo header-logo-left" onClick={() => navigate('home')} aria-label="Retour à l’accueil"><img className="header-logo-image header-logo-image-left" src={logoApelPaysBasque} alt="APEL Pays Basque" /></button>
        <nav className={open ? 'public-nav open' : 'public-nav'} aria-label="Navigation principale">
          {links.map(([label, target]) => <button key={target} className={page === target ? 'active' : ''} onClick={() => navigate(target)}>{label}</button>)}
          <Button onClick={() => navigate('login')} icon="user">Espace membre</Button>
        </nav>
        <button className="logo-button header-logo header-logo-right" onClick={() => navigate('home')} aria-label="Retour à l’accueil"><img className="header-logo-image header-logo-image-right" src={logoEmblemeDroite} alt="Emblème du Pays Basque" /></button>
        <button className="menu-toggle" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'x' : 'menu'} /></button>
      </div>
    </header>
  )
}

function Footer({ go }: { go: (page: Page) => void }) {
  const openContactMap = () => {
    go('contact')
    window.setTimeout(() => document.getElementById('contact-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120)
  }

  return (
    <footer>
      <div className="container footer-grid">
        <div><Logo officialMark /><p className="pb-[0px]">L’association des parents d’élèves<br />de l’enseignement libre du Pays Basque.</p></div>
        <div><h3>Navigation</h3><button onClick={() => go('about')}>Qui sommes-nous ?</button><button onClick={() => go('missions')}>Nos missions</button><button onClick={() => go('news')}>Actualités</button></div>
        <div className="footer-contact">
          <h3>Nous retrouver</h3>
          <button className="footer-address" onClick={openContactMap}>Maison Saint Joseph,<br />Chemin de Frais,<br />64100 Bayonne</button>
          <a href="tel:+33559440947">05 59 44 09 47</a>
          <a href="mailto:apelpaysbasque64@gmail.com">apelpaysbasque64@gmail.com</a>
          <div className="footer-socials">
            <a href="https://www.instagram.com/apel.paysbasque/" target="_blank" rel="noreferrer" aria-label="Instagram de l’APEL Pays Basque"><SocialIcon network="instagram" /></a>
            <a href="https://www.facebook.com/p/APEL-Pays-Basque-61576584140307/" target="_blank" rel="noreferrer" aria-label="Facebook de l’APEL Pays Basque"><SocialIcon network="facebook" /></a>
          </div>
        </div>
        <div><h3>Espace réservé</h3><button onClick={() => go('login')}>Accéder à l’espace APEL</button><span className="footer-pill"><Icon name="lock" size={14} /> Accès sécurisé</span></div>
      </div>
      <div className="container footer-bottom"><span>© APEL Pays Basque</span><span>Mentions légales</span><span>Politique de confidentialité</span></div>
    </footer>
  )
}

function SectionTitle({ eyebrow, title, intro, center = false }: { eyebrow?: string; title: string; intro?: string; center?: boolean }) {
  return <div className={`section-heading ${center ? 'center' : ''}`}>{eyebrow && <span className="eyebrow text-[rgb(29,_179,_174)]">{eyebrow}</span>}<h2>{title}</h2>{intro && <p>{intro}</p>}</div>
}

function MemberCarousel() {
  const [start, setStart] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setStart((value) => (value + 1) % members.length), 5000)
    return () => window.clearInterval(timer)
  }, [])
  const visible = [0, 1, 2].map((offset) => members[(start + offset) % members.length])
  return (
    <div className="member-carousel">
      <div className="member-row">
        {visible.map((member, index) => (
          <article className="member-card" key={`${member.id}-${start}`}>
            <div className={`member-photo member-photo-${(member.id % 3) + 1}`}><img src={member.photo} alt={member.label} /></div>
            <div><h3>{member.name}</h3><p>{member.role}</p></div>
            {index === 0 && <span className="member-accent">L’équipe</span>}
          </article>
        ))}
      </div>
      <div className="carousel-controls">
        <button aria-label="Membres précédents" onClick={() => setStart((start - 1 + members.length) % members.length)}><Icon name="chevron" /></button>
        <div className="dots">{members.map((member) => <button key={member.id} aria-label={`Aller à la position ${member.id + 1}`} className={member.id === start ? 'active' : ''} onClick={() => setStart(member.id)} />)}</div>
        <button className="next" aria-label="Membres suivants" onClick={() => setStart((start + 1) % members.length)}><Icon name="chevron" /></button>
      </div>
    </div>
  )
}

function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent) => { event.preventDefault(); setSent(true) }
  return (
    <form className={`contact-form ${compact ? 'compact' : ''}`} onSubmit={submit}>
      <div className="field-row"><label>Nom et prénom<input required placeholder="Votre nom" /></label><label>Adresse e-mail<input required type="email" placeholder="nom@exemple.fr" /></label></div>
      <label>Sujet<input required placeholder="Comment pouvons-nous vous aider ?" /></label>
      <label>Message<textarea required rows={compact ? 4 : 6} placeholder="Écrivez votre message ici…" /></label>
      <Button icon="send">Envoyer le message</Button>
      {sent && <p className="form-note" role="status">Merci. Dans ce prototype, le message n’est pas réellement transmis.</p>}
    </form>
  )
}

function Home({ go }: { go: (page: Page) => void }) {
  return (
    <>
      <section className="hero">
        <img src={paysBasqueCoastImage} alt="Vue sur la côte et les reliefs du Pays Basque" />
        <div className="hero-wash" />
        <div className="container hero-content">
          <span className="script">Ongi etorri !</span>
          <h1>Bienvenue ! <br /><em style={{ color: "1DB3AE" }}>à l’APEL Pays Basque</em></h1>
          <p>Ensemble, aux côtés des familles et des APEL locales, nous faisons vivre une communauté éducative engagée.</p>
          <div className="button-row"><Button onClick={() => go('missions')} icon="arrow">Découvrir nos missions</Button><Button variant="light" onClick={() => go('contact')}>Nous contacter</Button></div>
        </div>
        <div className="hero-label"><span>01</span><p>Au service des familles<br />et des APEL locales</p></div>
      </section>

      <section className="section about-home">
        <div className="container">
          <SectionTitle eyebrow="Notre association" title="Qui sommes-nous ?" intro="Des parents bénévoles engagés, au plus près des réalités du territoire." />
          <MemberCarousel />
          <div className="about-copy">
            <span className="quote-mark text-[rgb(29,_179,_174)]">“</span>
            <div>
              <p className="lead">L’APEL Pays Basque rassemble les APEL des établissements catholiques du territoire. Composée de parents bénévoles, elle accompagne les associations locales dans leurs projets, leur fonctionnement et leur développement.</p>
              <div className="copy-columns">
                <p>L’APEL Pays Basque connaît le territoire, les enjeux locaux, les chefs d’établissement, les OGEC. Elle siège dans les instances locales (CODIEC, UDOGEC…) et est l’interlocuteur privilégié des présidents d’APEL.</p>
                <p>En raison des spécificités des Pyrénées-Atlantiques, notre département compte deux APEL départementales : l’APEL Pays Basque et l’APEL Béarn. Ensemble, elles appartiennent au réseau de l’APEL, premier mouvement de parents d’élèves de l’enseignement libre. Elles adhèrent à l’APEL académique qui, elle-même, adhère à l’APEL Nationale.</p>
              </div>
              <Button variant="outline" onClick={() => go('about')} icon="arrow">En savoir plus sur notre organisation</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section missions-home" id="missions">
        <div className="container">
          <SectionTitle eyebrow="À vos côtés" title="Nos missions" intro="Cinq façons concrètes d’accompagner les familles et de soutenir l’action des APEL." center />
          <div className="mission-grid">
            {missions.map((mission, index) => <button className="mission-card" key={mission.title} onClick={() => go('missions')}><span className="mission-index">0{index + 1}</span><span className="icon-box mission-icon-accent" style={{ backgroundColor: 'rgba(29, 179, 174, 0.15)', ...(index === 0 ? { paddingRight: 3 } : {}) }}><Icon name={mission.icon} /></span><h3>{mission.title}</h3><p>{mission.text}</p><span className="card-link">Découvrir <Icon name="arrow" size={17} /></span></button>)}
          </div>
        </div>
      </section>

      <section className="engagement">
        <div className="container engagement-grid">
          <div className="engagement-photo"><img src={paysBasqueCoastImage} alt="Vue sur la côte et les reliefs du Pays Basque" /><span className="photo-caption">Donner un peu de temps,<br /><strong>faire beaucoup ensemble.</strong></span></div>
          <div className="engagement-copy"><SectionTitle eyebrow="Faire partie du mouvement" title="Pourquoi s’engager ?" /><p>Parce qu’une APEL, ce sont avant tout des parents qui donnent un peu de leur temps pour beaucoup de projets.</p><p>Quelques heures dans l’année ou un engagement plus régulier : chaque bénévole contribue à faire vivre son établissement et à renforcer les liens entre les familles, les équipes éducatives et les élèves.</p><blockquote>Ensemble, nous faisons grandir bien plus qu’une association : nous faisons vivre une communauté éducative.</blockquote><Button onClick={() => go('missions')} icon="arrow">Découvrir comment s’engager</Button></div>
        </div>
      </section>

      <section className="section news-home">
        <div className="container">
          <div className="section-top"><SectionTitle eyebrow="La vie du réseau" title="Nos actualités" /><Button variant="outline" onClick={() => go('news')} icon="arrow">Toutes les actualités</Button></div>
          <div className="news-grid">{news.map((item, index) => <NewsCard key={index} item={item} index={index} onClick={() => go('article')} />)}</div>
        </div>
      </section>

      <section className="local-cta">
        <div className="container local-cta-inner"><div className="local-icon"><Icon name="lock" size={30} /></div><div><span className="eyebrow">Votre espace dédié</span><h2>Vous êtes une APEL locale ?</h2><p>Retrouvez dans votre espace dédié les ressources, les documents et les informations utiles au fonctionnement de votre association.</p></div><Button variant="light" onClick={() => go('login')} icon="arrow">Accéder à mon espace APEL</Button></div>
      </section>

      <section className="section contact-home">
        <div className="container contact-grid">
          <div><SectionTitle eyebrow="Restons en contact" title="Nous contacter" intro="Une question, un besoin d’accompagnement ou simplement envie d’échanger ? Écrivez-nous." /><div className="contact-details"><span><Icon name="mail" /></span><div><h3>Coordonnées officielles</h3><p>Adresse, téléphone et e-mail<br />à intégrer prochainement</p></div></div><p className="script contact-script">À votre écoute</p></div>
          <ContactForm compact />
        </div>
      </section>
    </>
  )
}

function NewsCard({ item, index, onClick }: { item: typeof news[number]; index: number; onClick: () => void }) {
  return <article className="news-card"><button className={`news-image news-image-${index}`} onClick={onClick} aria-label={`Lire ${item.title}`}><span>Visuel temporaire</span></button><div className="news-body"><span className="news-date">{item.date} · EXEMPLE</span><h3>{item.title}</h3><p>{item.excerpt}</p><button className="card-link" onClick={onClick}>Lire la suite <Icon name="arrow" size={17} /></button></div></article>
}

function PageHero({ eyebrow, title, text, turquoiseEyebrow = false }: { eyebrow: string; title: string; text: string; turquoiseEyebrow?: boolean }) {
  return <section className={`page-hero ${turquoiseEyebrow ? 'turquoise-eyebrow' : ''}`}><div className="container"><span className="eyebrow text-[rgb(29,_179,_174)]">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div><span className="page-hero-script">APEL</span></section>
}

function AboutPage() {
  return <>
    <PageHero eyebrow="Notre association" title="Qui sommes-nous ?" text="Une association proche du terrain, au service des parents et des communautés éducatives du Pays Basque." turquoiseEyebrow />
    <section className="section"><div className="container content-split"><div><SectionTitle title="Un réseau engagé et solidaire" /><p className="lead">L’APEL Pays Basque rassemble et accompagne les APEL des établissements catholiques du territoire.</p><p>Composée de parents bénévoles, elle soutient les associations locales dans leurs projets, leur fonctionnement et leur développement. Elle connaît les réalités du territoire et représente les familles auprès des instances locales.</p><p>Elle est notamment l’interlocuteur privilégié des présidents d’APEL et participe aux instances de l’enseignement catholique.</p></div><div className="image-frame"><img src={paysBasqueCoastImage} alt="Vue sur la côte et les reliefs du Pays Basque" /><span>Proches du terrain</span></div></div></section>
    <section className="section soft-section"><div className="container"><SectionTitle eyebrow="Comprendre le réseau" title="Organisation de l’APEL" center /><div className="network"><div className="network-pair"><article><strong>APEL Pays Basque</strong><span>Territoire départemental</span></article></div><span className="network-line" /><article><strong>APEL AQUITAINE</strong><span>Coordination académique</span></article><span className="network-line" /><article className="national"><strong>APEL Nationale</strong><span>Premier mouvement de parents d’élèves de l’enseignement libre</span></article></div></div></section>
    <section className="section about-team-section"><div className="container"><SectionTitle eyebrow="Les visages de l’association" title="Des parents bénévoles" intro="Les photographies, noms et fonctions officiels seront intégrés ici après validation." /><MemberCarousel /></div></section>
  </>
}

function MissionsPage() {
  return <>
    <PageHero eyebrow="Notre action" title="Nos missions et nos actions" text="Représenter, informer, accompagner, former et créer du lien : cinq engagements au service des familles." />
    <section className="section"><div className="container mission-list">{missions.map((mission, index) => <article key={mission.title}><span className="big-number">0{index + 1}</span><span className="icon-box"><Icon name={mission.icon} size={28} /></span><div><h2>{mission.title}</h2><p>{mission.text}</p><p>Une action pensée pour répondre concrètement aux besoins des équipes locales, faciliter leur engagement et renforcer la dynamique du réseau.</p></div></article>)}</div></section>
    <section className="quote-band"><div className="container"><span className="script">Ensemble</span><p>Chaque mission prend vie grâce à l’engagement des parents bénévoles et au dialogue avec les communautés éducatives.</p></div></section>
  </>
}

function NewsPage({ go }: { go: (page: Page) => void }) {
  return <><PageHero eyebrow="La vie du réseau" title="Actualités" text="Retrouvez prochainement ici les nouvelles, rencontres et ressources de l’APEL Pays Basque." /><section className="section"><div className="container"><div className="filter-row"><button className="active">Toutes les actualités</button><button>Vie du réseau</button><button>Ressources</button><button>Rencontres</button></div><div className="news-grid">{[...news, ...news].map((item, index) => <NewsCard key={index} item={item} index={index % 3} onClick={() => go('article')} />)}</div></div></section></>
}

function ArticlePage({ go }: { go: (page: Page) => void }) {
  return <main className="article-page"><div className="container article-container"><button className="back-link" onClick={() => go('news')}><Icon name="arrow" size={18} /> Retour aux actualités</button><span className="news-date">EXEMPLE TEMPORAIRE · DATE À VENIR</span><h1>Titre de l’actualité à venir</h1><p className="article-lead">Cette page présente le modèle qui accueillera les futures actualités de l’APEL Pays Basque.</p><img src={paysBasqueCoastImage} alt="Vue sur la côte et les reliefs du Pays Basque" /><div className="article-copy"><p>Le contenu définitif sera publié par l’équipe de l’APEL Pays Basque. Cette mise en page permet de présenter une information de façon claire, agréable et accessible sur tous les écrans.</p><h2>Un intertitre pour structurer l’article</h2><p>Les actualités pourront mettre en avant les rencontres du réseau, des ressources utiles, des retours sur les actions menées et les informations importantes pour les familles et les associations locales.</p><blockquote>Un espace vivant pour partager les initiatives et renforcer les liens au sein du réseau.</blockquote></div></div></main>
}

function ContactPage() {
  const address = 'Maison Saint Joseph, Chemin de Frais, 64100 Bayonne'
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`

  return (
    <>
      <PageHero
        eyebrow="À votre écoute"
        title="Nous contacter"
        text="Une question, un besoin d’accompagnement ou envie d’échanger avec notre équipe ? Retrouvez toutes nos coordonnées."
      />
      <section className="section contact-page">
        <div className="container">
          <div className="contact-page-grid">
            <aside className="contact-coordinates">
              <span className="eyebrow text-[rgb(29,_179,_174)]">APEL Pays Basque</span>
              <h2>Nos coordonnées</h2>
              <p className="contact-intro">Nous sommes à votre disposition pour accompagner les familles et les équipes APEL du territoire.</p>

              <div className="info-card">
                <span className="info-icon"><Icon name="home" /></span>
                <div><strong>Adresse</strong><address>{address}</address></div>
              </div>
              <a className="info-card" href="tel:+33559440947">
                <span className="info-icon"><Icon name="link" /></span>
                <div><strong>Téléphone</strong><span>05 59 44 09 47</span></div>
              </a>
              <a className="info-card" href="mailto:apelpaysbasque64@gmail.com">
                <span className="info-icon"><Icon name="mail" /></span>
                <div><strong>Adresse e-mail</strong><span>apelpaysbasque64@gmail.com</span></div>
              </a>
              <a className="info-card" href="https://www.instagram.com/apel.paysbasque/" target="_blank" rel="noreferrer">
                <span className="info-icon instagram-icon bg-[rgba(29,_179,_174,_0.15)]">ig</span>
                <div><strong>Instagram</strong><span>@apel.paysbasque</span></div>
              </a>

              <a className="btn btn-primary route-button" href={directionsUrl} target="_blank" rel="noreferrer">
                Calculer mon itinéraire <Icon name="arrow" size={18} />
              </a>
            </aside>

            <div className="map-panel" id="contact-map">
              <div className="map-heading"><span>Maison Saint Joseph</span><small>Bayonne · Pyrénées-Atlantiques</small></div>
              <iframe
                src={mapUrl}
                title="Carte Google Maps de l’APEL Pays Basque"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="contact-form-section">
            <div>
              <span className="eyebrow text-[rgb(29,_179,_174)]">Écrivez-nous</span>
              <h2>Envoyer un message</h2>
              <p>Utilisez ce formulaire pour nous faire part de votre demande. Notre équipe vous répondra dans les meilleurs délais.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}

function LoginPage({ go }: { go: (page: Page) => void }) {
  return <main className="login-page"><div className="login-visual"><img src={paysBasqueCoastImage} alt="Vue sur la côte et les reliefs du Pays Basque" /><div className="login-overlay"><Logo /><blockquote>Un espace simple et pratique pour accompagner votre APEL au quotidien.</blockquote></div></div><div className="login-panel"><button className="back-link" onClick={() => go('home')}><Icon name="arrow" size={18} /> Retour au site</button><div className="login-box"><span className="icon-box"><Icon name="lock" /></span><span className="eyebrow">Espace réservé</span><h1>Connexion à<br />votre espace APEL</h1><p>Accédez à vos documents et à vos démarches.</p><label>Adresse e-mail ou identifiant<input type="email" placeholder="votre@email.fr" /></label><label>Mot de passe<input type="password" placeholder="Votre mot de passe" /></label><button className="forgot">Mot de passe oublié ?</button><Button onClick={() => go('apel-dashboard')} icon="arrow">Se connecter</Button><p className="demo-note">Prototype : aucun compte réel n’est nécessaire.</p><div className="demo-links"><button onClick={() => go('apel-dashboard')}>Voir l’espace APEL</button><button onClick={() => go('admin-dashboard')}>Voir l’administration</button></div></div></div></main>
}

const apelNav: [string, Page, IconName][] = [
  ['Tableau de bord', 'apel-dashboard', 'home'], ['Bibliothèque', 'apel-library', 'book'], ['Déposer un document', 'apel-upload', 'upload'], ['Assemblée générale', 'apel-ag', 'calendar'], ['Mon compte', 'apel-account', 'user'],
]
const adminNav: [string, Page, IconName][] = [
  ['Tableau de bord', 'admin-dashboard', 'home'], ['Comptes et accès', 'admin-accounts', 'people'], ['Bibliothèque', 'admin-library', 'book'], ['Documents reçus', 'admin-received', 'file'], ['Suivi des AG', 'admin-ag', 'calendar'], ['Actualités', 'admin-news', 'edit'], ['Contenus publics', 'admin-content', 'link'],
]

function PrivateLayout({ admin = false, page, go, children }: { admin?: boolean; page: Page; go: (page: Page) => void; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const nav = admin ? adminNav : apelNav
  return <div className="private-shell"><aside className={open ? 'private-sidebar open' : 'private-sidebar'}><div className="sidebar-brand"><Logo /><button onClick={() => setOpen(false)}><Icon name="x" /></button></div><div className={`space-label ${admin ? 'admin' : ''}`}><span>{admin ? 'Administration' : 'Espace APEL'}</span><small>{admin ? 'Gestion du site' : 'Association locale'}</small></div><nav>{nav.map(([label, target, icon]) => <button key={target} className={page === target ? 'active' : ''} onClick={() => { go(target); setOpen(false) }}><Icon name={icon} /><span>{label}</span><Icon name="chevron" size={16} /></button>)}</nav><button className="site-return" onClick={() => go('home')}><Icon name="arrow" size={18} /> Retour au site public</button></aside><div className="private-main"><header className="private-header"><button className="private-menu" onClick={() => setOpen(true)}><Icon name="menu" /></button><div className="private-search"><Icon name="search" size={18} /><span>Rechercher…</span></div><div className="private-user"><span>{admin ? 'AD' : 'AP'}</span><div><strong>{admin ? 'Administration' : 'Mon APEL'}</strong><small>Prototype</small></div></div></header><main className="private-content">{children}</main></div></div>
}

function PrivateHeading({ eyebrow, title, text, action }: { eyebrow: string; title: string; text?: string; action?: ReactNode }) {
  return <div className="private-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>{action}</div>
}

function ApelDashboard({ go }: { go: (page: Page) => void }) {
  const cards: [string, string, Page, IconName][] = [['Bibliothèque documentaire', 'Consulter les ressources partagées', 'apel-library', 'book'], ['Déposer un document', 'Transmettre un fichier à l’administration', 'apel-upload', 'upload'], ['Déclarer une assemblée générale', 'Renseigner ou modifier les informations', 'apel-ag', 'calendar'], ['Gérer mon compte', 'Mettre à jour les informations autorisées', 'apel-account', 'user']]
  return <><PrivateHeading eyebrow="Bonjour" title="Tableau de bord" text="Retrouvez ici tous les outils utiles au fonctionnement de votre association." /><div className="dashboard-grid">{cards.map(([title, text, target, icon], index) => <button className="dashboard-card" key={target} onClick={() => go(target)}><span className="icon-box apel-dashboard-icon" style={index < 3 ? { backgroundColor: 'rgba(206, 0, 127, 0.15)' } : undefined}><Icon name={icon} /></span><div><h2>{title}</h2><p>{text}</p></div><Icon name="arrow" /></button>)}</div><div className="private-notice" style={{ backgroundColor: 'rgba(206, 0, 127, 0.15)' }}><span className="apel-dashboard-icon"><Icon name="info" /></span><div><strong>Bienvenue dans votre espace de démonstration</strong><p>Les dépôts de fichiers et modifications sont représentés visuellement et ne sont pas enregistrés.</p></div></div></>
}

const documents = [
  ['Guide du président d’APEL', 'Vie associative', '12 septembre 2025'],
  ['Préparer son assemblée générale', 'Gouvernance', '5 septembre 2025'],
  ['Ressources de communication', 'Communication', '28 août 2025'],
  ['Fiche pratique — organiser une réunion', 'Outils', '16 juillet 2025'],
]

function DocumentsTable({ admin = false, received = false }: { admin?: boolean; received?: boolean }) {
  return <div className="table-card"><div className="table-tools"><div className="search-input"><Icon name="search" size={18} /><input placeholder="Rechercher un document" /></div><select aria-label="Filtrer par catégorie"><option>Toutes les catégories</option><option>Vie associative</option><option>Gouvernance</option></select></div><div className="responsive-table"><table><thead><tr><th>Document</th>{received && <th>APEL expéditrice</th>}<th>{received ? 'Déposant / commentaire' : 'Catégorie'}</th><th>Date</th><th>Action</th></tr></thead><tbody>{documents.map((doc, index) => <tr key={doc[0]}><td><span className="file-name"><Icon name="file" /><strong>{received ? `Document reçu ${index + 1}.pdf` : doc[0]}</strong></span></td>{received && <td>APEL locale — exemple</td>}<td>{received ? 'Nom à renseigner · Commentaire facultatif' : doc[1]}</td><td>{doc[2]}</td><td><div className="table-actions"><button aria-label="Télécharger"><Icon name="download" size={19} /></button>{admin && !received && <><button aria-label="Modifier"><Icon name="edit" size={19} /></button><button aria-label="Supprimer"><Icon name="trash" size={19} /></button></>}</div></td></tr>)}</tbody></table></div></div>
}

function ApelLibrary() {
  return <><PrivateHeading eyebrow="Ressources" title="Bibliothèque documentaire" text="Consultez et téléchargez les documents mis à disposition par l’administration." /><DocumentsTable /></>
}

function UploadPage() {
  const [sent, setSent] = useState(false)
  return <><PrivateHeading eyebrow="Transmission sécurisée" title="Déposer un document" text="Ce document sera visible uniquement par votre APEL et par l’administration." /><form className="private-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}><div className="privacy-note"><Icon name="lock" /><p><strong>Document privé</strong><br />Les autres APEL locales ne pourront pas consulter ce dépôt.</p></div><label className="drop-zone"><Icon name="upload" size={30} /><strong>Sélectionnez un fichier</strong><span>ou glissez-déposez-le ici</span><small>PDF, DOCX, XLSX — 10 Mo maximum</small><input type="file" /></label><label>Nom du déposant<input required placeholder="Nom et prénom" /></label><label>Commentaire facultatif<textarea rows={4} placeholder="Ajoutez une précision utile…" /></label><Button icon="send">Envoyer le document</Button>{sent && <p className="form-note">Démonstration : le document n’a pas été réellement envoyé.</p>}</form></>
}

function AssemblyForm() {
  const [saved, setSaved] = useState(false)
  return <><PrivateHeading eyebrow="Vie associative" title="Assemblée générale" text="Déclarez votre prochaine assemblée générale ou modifiez les informations déjà renseignées." /><form className="private-form" onSubmit={(e) => { e.preventDefault(); setSaved(true) }}><div className="field-row"><label>Date de l’assemblée générale<input required type="date" /></label><label>Heure<input required type="time" /></label></div><label>Lieu<input required placeholder="Lieu de l’assemblée générale" /></label><label>Informations complémentaires facultatives<textarea rows={5} placeholder="Précisions d’accès, informations utiles…" /></label><div className="button-row"><Button icon="edit">Enregistrer la déclaration</Button><Button variant="outline">Annuler</Button></div>{saved && <p className="form-note">Démonstration : les informations ne sont pas enregistrées.</p>}</form></>
}

function AccountPage() {
  return <><PrivateHeading eyebrow="Paramètres" title="Gestion du compte" text="Consultez et mettez à jour les informations autorisées." /><form className="private-form"><h2>Informations de l’association</h2><label>Nom de l’APEL<input defaultValue="APEL locale — exemple" /></label><div className="field-row"><label>Nom du contact<input placeholder="À renseigner" /></label><label>Adresse e-mail<input type="email" placeholder="À renseigner" /></label></div><hr /><h2>Modifier le mot de passe</h2><label>Mot de passe actuel<input type="password" /></label><div className="field-row"><label>Nouveau mot de passe<input type="password" /></label><label>Confirmer le mot de passe<input type="password" /></label></div><Button>Enregistrer les modifications</Button></form></>
}

function AdminDashboard({ go }: { go: (page: Page) => void }) {
  const stats: [string, string, IconName][] = [['24', 'Comptes APEL', 'people'], ['18', 'Documents partagés', 'book'], ['7', 'AG déclarées', 'calendar'], ['3', 'Documents reçus', 'file']]
  return <><PrivateHeading eyebrow="Vue d’ensemble" title="Administration" text="Pilotez les accès, les ressources et les contenus depuis un espace unique." action={<Button icon="plus" onClick={() => go('admin-news')}>Créer une actualité</Button>} /><div className="stat-grid">{stats.map(([number, label, icon]) => <article key={label}><span className="icon-box"><Icon name={icon} /></span><strong>{number}</strong><p>{label}</p><small>Données de démonstration</small></article>)}</div><div className="admin-columns"><div className="panel"><h2>Accès rapides</h2>{adminNav.slice(1, 5).map(([label, target, icon]) => <button key={target} onClick={() => go(target)}><Icon name={icon} /><span>{label}</span><Icon name="arrow" size={18} /></button>)}</div><div className="panel"><h2>Activité récente</h2>{['Document reçu d’une APEL locale', 'Déclaration d’AG mise à jour', 'Ressource ajoutée à la bibliothèque'].map((item, index) => <div className="activity" key={item}><span>{index + 1}</span><div><strong>{item}</strong><small>Exemple temporaire</small></div></div>)}</div></div></>
}

function AdminAccounts() {
  return <><PrivateHeading eyebrow="Utilisateurs" title="Gestion des comptes et des accès" text="Créez les accès et gérez les informations des APEL locales." action={<Button icon="plus">Créer un accès</Button>} /><div className="table-card"><div className="table-tools"><div className="search-input"><Icon name="search" size={18} /><input placeholder="Rechercher une APEL" /></div><select><option>Tous les accès</option><option>Actifs</option><option>Suspendus</option></select></div><div className="responsive-table"><table><thead><tr><th>Association</th><th>Contact</th><th>Accès</th><th>Dernière connexion</th><th>Actions</th></tr></thead><tbody>{[1,2,3,4].map((n) => <tr key={n}><td><strong>APEL locale — exemple {n}</strong></td><td>Contact à renseigner</td><td><span className="status">Actif</span></td><td>Date fictive</td><td><div className="table-actions"><button><Icon name="edit" size={19} /></button><button><Icon name="lock" size={19} /></button></div></td></tr>)}</tbody></table></div></div></>
}

function AdminLibrary() {
  return <><PrivateHeading eyebrow="Ressources communes" title="Bibliothèque documentaire" text="Ajoutez, classez et mettez à jour les documents accessibles aux APEL locales." action={<Button icon="plus">Ajouter un document</Button>} /><DocumentsTable admin /></>
}

function AdminReceived() {
  return <><PrivateHeading eyebrow="Transmissions privées" title="Documents reçus" text="Consultez les documents envoyés par chaque APEL locale." /><div className="private-notice"><span><Icon name="lock" /></span><div><strong>Accès confidentiel</strong><p>Chaque document reste accessible uniquement à l’APEL expéditrice et à l’administration.</p></div></div><DocumentsTable received /></>
}

function AdminAG() {
  return <><PrivateHeading eyebrow="Pilotage" title="Suivi des assemblées générales" text="Consultez et filtrez les déclarations des APEL locales." /><div className="table-card"><div className="table-tools"><div className="search-input"><Icon name="search" size={18} /><input placeholder="Rechercher une association" /></div><input type="date" aria-label="Filtrer par date" /></div><div className="responsive-table"><table><thead><tr><th>Nom de l’APEL</th><th>Date</th><th>Heure</th><th>Lieu</th><th>Détails</th></tr></thead><tbody>{[1,2,3,4,5].map((n) => <tr key={n}><td><strong>APEL locale — exemple {n}</strong></td><td>Date à venir</td><td>18:30</td><td>Lieu à renseigner</td><td><button className="text-button">Consulter</button></td></tr>)}</tbody></table></div></div></>
}

function AdminNews() {
  return <><PrivateHeading eyebrow="Contenus publics" title="Gestion des actualités" text="Créez, modifiez et organisez les actualités publiées sur le site." action={<Button icon="plus">Créer une actualité</Button>} /><div className="content-list">{news.map((item, index) => <article key={index}><div className={`content-thumb news-image-${index}`} /><div><span className="news-date">BROUILLON · EXEMPLE</span><h2>{item.title}</h2><p>{item.excerpt}</p></div><div className="table-actions"><button><Icon name="edit" /></button><button><Icon name="trash" /></button></div></article>)}</div></>
}

function AdminContent() {
  return <><PrivateHeading eyebrow="Pages du site" title="Gestion des contenus publics" text="Accédez aux principales sections éditoriales du site." /><div className="content-management">{['Page d’accueil', 'Qui sommes-nous ?', 'Nos missions et nos actions', 'Page contact'].map((item, index) => <article key={item}><span>0{index + 1}</span><div><h2>{item}</h2><p>Textes, images et informations de la page</p></div><Button variant="outline" icon="edit">Modifier</Button></article>)}</div></>
}

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const go = (target: Page) => { setPage(target); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const publicPages: Page[] = ['home', 'about', 'missions', 'news', 'article', 'contact']
  const isPublic = publicPages.includes(page)
  const isApel = page.startsWith('apel-')
  const renderPublic = () => {
    if (page === 'home') return <Home go={go} />
    if (page === 'about') return <AboutPage />
    if (page === 'missions') return <MissionsPage />
    if (page === 'news') return <NewsPage go={go} />
    if (page === 'article') return <ArticlePage go={go} />
    return <ContactPage />
  }
  const renderApel = () => {
    if (page === 'apel-dashboard') return <ApelDashboard go={go} />
    if (page === 'apel-library') return <ApelLibrary />
    if (page === 'apel-upload') return <UploadPage />
    if (page === 'apel-ag') return <AssemblyForm />
    return <AccountPage />
  }
  const renderAdmin = () => {
    if (page === 'admin-dashboard') return <AdminDashboard go={go} />
    if (page === 'admin-accounts') return <AdminAccounts />
    if (page === 'admin-library') return <AdminLibrary />
    if (page === 'admin-received') return <AdminReceived />
    if (page === 'admin-ag') return <AdminAG />
    if (page === 'admin-news') return <AdminNews />
    return <AdminContent />
  }
  if (page === 'login') return <LoginPage go={go} />
  if (isApel) return <PrivateLayout page={page} go={go}>{renderApel()}</PrivateLayout>
  if (!isPublic) return <PrivateLayout admin page={page} go={go}>{renderAdmin()}</PrivateLayout>
  return <><PublicHeader page={page} go={go} /><main>{renderPublic()}</main><Footer go={go} /></>
}
