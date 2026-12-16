import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { initDrawer } from './interactions/drawer.js';
import { initFeatureExplorer } from './interactions/featureExplorer.js';
import { initPipelineSelector } from './interactions/pipelineSelector.js';
import { initTabs } from './interactions/tabs.js';
import { initCharts } from './interactions/chartsInit.js';

import { initHeroMotion } from './animations/heroMotion.js';
import { initProgressAndNav } from './animations/progressAndNav.js';
import { initScrollyManualControls, initScrollyScrollTriggers } from './animations/scrollySteps.js';
import { initSectionReveals } from './animations/sectionReveals.js';

gsap.registerPlugin(ScrollTrigger);

function boot() {
  const cleanups = [
    initDrawer(),
    initFeatureExplorer(),
    initPipelineSelector(),
    initTabs(),
    initCharts(),
    initScrollyManualControls(),
  ];

  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      reduceMotion: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { isDesktop, isMobile, reduceMotion } = context.conditions;

      initProgressAndNav(gsap, ScrollTrigger, { reduceMotion });

      if (reduceMotion) {
        return;
      }

      initHeroMotion(gsap, { isMobile });
      initSectionReveals(gsap, { isMobile });

      if (isDesktop) {
        initScrollyScrollTriggers(ScrollTrigger);
      }
    }
  );

  const teardown = () => {
    mm.revert();
    cleanups.forEach((fn) => {
      if (typeof fn === 'function') fn();
    });
  };

  window.addEventListener('pagehide', teardown, { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

