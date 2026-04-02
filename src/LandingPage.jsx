import React from 'react';
import { Button, Card, Elevation, Icon, Tooltip, Position, Intent } from '@blueprintjs/core';
import ButtonsDemo from './components/ButtonsDemo.jsx';
import SelectDemo from './components/SelectDemo.jsx';
import TableDemo from './components/TableDemo.jsx';
import DateTimeDemo from './components/DateTimeDemo.jsx';
import CardDemo from './components/CardDemo.jsx';
import FeedbackDemo from './components/FeedbackDemo.jsx';

const ShowcaseSection = ({ id, label, title, subtitle, children, tooltip }) => (
  <div className="animate-fade" style={{ marginBottom: '4rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
      <span className="section-label">{label}</span>
      <Tooltip content={tooltip} position={Position.RIGHT} intent={Intent.PRIMARY}>
        <Icon icon="info-sign" color="#48aff0" style={{ cursor: 'pointer' }} />
      </Tooltip>
    </div>
    <Card elevation={Elevation.TWO} className="glass-container">
      <h2 style={{ marginTop: 0, fontWeight: 700 }}>{title}</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{subtitle}</p>
      <div className="demo-component-wrapper">
        {children}
      </div>
    </Card>
  </div>
);

const ArchBox = ({ title, desc, icon }) => (
  <div className="arch-box">
    <Icon icon={icon} size={30} color="#48aff0" style={{ marginBottom: '1rem' }} />
    <div className="arch-title">{title}</div>
    <div className="arch-desc">{desc}</div>
  </div>
);

function LandingPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="hero-section animate-fade">
        <h1 className="hero-title">Blueprint Showroom</h1>
        <p className="hero-subtitle">
          Prémiová základňa pre vaše dátovo náročné React aplikácie. Moderný dizajn, 
          vysoký výkon a PWA pripravenosť v jednom balíku.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Button intent={Intent.PRIMARY} large icon="rocket" rightIcon="chevron-right">
            Začať projekt
          </Button>
          <Button minimal large icon="git-repo" style={{ color: 'white' }}>
            GitHub Repozitár
          </Button>
        </div>
      </section>

      {/* Main Grid */}
      <main className="landing-grid">
        <ShowcaseSection 
          label="Interaktivita" 
          title="Moderné Tlačidlá" 
          subtitle="Základný stavebný prvok každej aplikácie s jasnou hierarchiou a stavmi."
          tooltip="Komponenty z @blueprintjs/core. Podporujú rôzne 'intents' (Primary, Success...) a štýly (Minimal, Outlined)."
        >
          <ButtonsDemo />
        </ShowcaseSection>

        <ShowcaseSection 
          label="Odozva" 
          title="Spätná Väzba" 
          subtitle="Informujte užívateľa o stave systému pomocou Toastov, Dialógov a Alertov."
          tooltip="Vstavaná podpora pre asynchrónne notifikácie a modálne okná, ktoré nezmrazia UI."
        >
          <FeedbackDemo />
        </ShowcaseSection>

        <ShowcaseSection 
          label="Dáta" 
          title="Interaktívne Tabuľky" 
          subtitle="Vysokovýkonné mriežky pre zobrazenie a editáciu veľkého množstva dát."
          tooltip="Využíva @blueprintjs/table. Optimalizované pre renderovanie tisícov riadkov bez straty výkonu."
        >
          <TableDemo />
        </ShowcaseSection>

        <ShowcaseSection 
          label="Výber" 
          title="Pokročilý Select" 
          subtitle="Filtrovanie a výber z rozsiahlych zoznamov s okamžitou odozvou."
          tooltip="Súčasť @blueprintjs/select. Podporuje fuzzy vyhľadávanie a custom renderovanie položiek."
        >
          <SelectDemo />
        </ShowcaseSection>

        <ShowcaseSection 
          label="Čas" 
          title="Kalendár a Čas" 
          subtitle="Elegantné riešenie pre výber dátumov a časových rozsahov."
          tooltip="Z balíka @blueprintjs/datetime. Plná podpora lokalizácie a rôznych formátov zobrazenia."
        >
          <DateTimeDemo />
        </ShowcaseSection>

        <ShowcaseSection 
          label="Obsah" 
          title="Informačné Karty" 
          subtitle="Flexibilné kontajnery na zoskupovanie informácií s vizuálnou hĺbkou."
          tooltip="Komponent Card s podporou pre interaktívnu eleváciu (tieňovanie) pri prechode myšou."
        >
          <CardDemo />
        </ShowcaseSection>
      </main>

      {/* Architecture Section */}
      <section className="animate-fade" style={{ padding: '4rem 2rem', background: 'rgba(0,0,0,0.2)', marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontWeight: 700 }}>Z čoho sa to skladá?</h2>
        <div className="arch-grid">
          <ArchBox 
            icon="flash" 
            title="Vite" 
            desc="Bleskurýchly build tool a dev server pre okamžitú spätnú väzbu." 
          />
          <div className="arch-connector" />
          <ArchBox 
            icon="code-block" 
            title="React 18" 
            desc="Deklaratívne UI, ktoré efektívne spravuje stav a komponenty." 
          />
          <div className="arch-connector" />
          <ArchBox 
            icon="layers" 
            title="BlueprintJS" 
            desc="Robustný toolkit pre komplexné desktopové web aplikácie." 
          />
        </div>
      </section>

      {/* Footer / Tech Stack */}

      <footer style={{ padding: '4rem 2rem', borderTop: '1px solid var(--glass-border)', marginTop: '4rem', textAlign: 'center' }}>
        <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '3px' }}>
          Technologický Stack
        </h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '2rem', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <Icon icon="flash" size={30} color="#48aff0" />
            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>Vite</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Icon icon="code-block" size={30} color="#48aff0" />
            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>React 18</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Icon icon="layers" size={30} color="#48aff0" />
            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>BlueprintJS</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Icon icon="mobile-video" size={30} color="#48aff0" />
            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>PWA Support</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
