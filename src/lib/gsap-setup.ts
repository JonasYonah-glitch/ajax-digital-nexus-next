import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Only register plugins in browser (SSR safety)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

gsap.defaults({
  duration: 0.6,
  ease: 'power2.out',
});

export { gsap, ScrollTrigger, SplitText };
