import SiteNav from '@/components/SiteNav';
import Hero from '@/components/Hero';
import AppFrame from '@/components/AppFrame';
import Results from '@/components/Results';
import StackSection from '@/components/StackSection';
import ClosingFooter from '@/components/ClosingFooter';

/*
  type: software (site-kind software)
  deal: hero collage, nav-centre (dealt nav-cards: no photographs for its cards), close-type,
        footer-statement, rhythm dark-band, buttons solid, mark: the client's logo (dealt initial),
        palette: the landing's own colours (start.mjs brand), pairing funnel, radius sharp,
        ground sage, effect fluted-glass (hero frame), card ground silk-folds, CSS grounds none
        (dealt bg-halo and bg-dots; bg-halo does not fit the app-frame, dealt again: all plain)
  moments: iris-opens on #stack, the dark band (dealt counter-rolls first, dealt again: the page has
        no proof figures for it)
  Screens at 1440x900: hero 1, #analisis 1, #resultados 2, #stack 1, footer 1 (no FAQ: alone it
        held under one screen with no visual, and the old page had none).
*/
export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="top">
        <Hero />
        <AppFrame />
        <Results />
        <StackSection />
      </main>
      <ClosingFooter />
    </>
  );
}
