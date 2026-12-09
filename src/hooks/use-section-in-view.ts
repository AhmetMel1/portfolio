import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

import { useActiveSection } from '@/components/active-section-provider';
import type { SectionName } from '@/lib/types';

export const useSectionInView = (sectionName: SectionName) => {
  // A section is "active" while it crosses the vertical middle of the
  // viewport. Unlike a visibility-ratio threshold, this also works for
  // sections taller than the screen (e.g. experience on mobile).
  const { ref, inView } = useInView({
    rootMargin: '-50% 0px -50% 0px',
  });
  const { setActiveSection, timeOfLastClick } = useActiveSection();

  useEffect(() => {
    const handleScroll = () => {
      if (inView && Date.now() - timeOfLastClick > 1000) {
        setActiveSection(sectionName);
      }
    };

    // Also react when the section enters the middle line without a further
    // scroll event (e.g. scrolling stopped right as it came into view).
    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [inView, setActiveSection, timeOfLastClick, sectionName]);

  return {
    ref,
  };
};
