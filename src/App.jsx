import { useEffect } from 'react';
import { initSmoothScroll } from './lib/smooth.js';
import { initAnimations } from './lib/animations.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustedBy from './components/TrustedBy.jsx';
import Chaos from './components/Chaos.jsx';
import Fixes from './components/Fixes.jsx';
import FeaturesIntro from './components/FeaturesIntro.jsx';
import FeatureNotes from './components/FeatureNotes.jsx';
import FeatureTasks from './components/FeatureTasks.jsx';
import FeatureWikis from './components/FeatureWikis.jsx';
import FeatureGoals from './components/FeatureGoals.jsx';
import FeatureWhiteboard from './components/FeatureWhiteboard.jsx';
import Integrations from './components/Integrations.jsx';
import Mission from './components/Mission.jsx';
import NextGen from './components/NextGen.jsx';
import Companies from './components/Companies.jsx';
import Templates from './components/Templates.jsx';
import Testimonials from './components/Testimonials.jsx';
import WhoUses from './components/WhoUses.jsx';
import WhyFrame from './components/WhyFrame.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    const cleanupSmooth = initSmoothScroll();
    const cleanupAnimations = initAnimations();

    return () => {
      cleanupAnimations();
      cleanupSmooth();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Chaos />
        <Fixes />
        <FeaturesIntro />
        <FeatureNotes />
        <FeatureTasks />
        <FeatureWikis />
        <FeatureGoals />
        <FeatureWhiteboard />
        <Integrations />
        <Mission />
        <NextGen />
        <Companies />
        <Templates />
        <Testimonials />
        <WhoUses />
        <WhyFrame />
      </main>
      <Footer />
    </>
  );
}
