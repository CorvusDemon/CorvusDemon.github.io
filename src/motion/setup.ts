import { gsap } from 'gsap';
import { setTransition, ease } from '../engine';

export function setupMotion() {
  setTransition({
    leave: (curtain) =>
      gsap
        .timeline()
        .set(curtain, { autoAlpha: 1 })
        .fromTo(
          curtain.querySelector('.curtain__panel'),
          { yPercent: 100 },
          { yPercent: 0, duration: 0.5, ease: ease.inOut },
        ),
    enter: (curtain) =>
      gsap
        .timeline()
        .to(curtain.querySelector('.curtain__panel'), {
          yPercent: -100,
          duration: 0.62,
          ease: ease.inOut,
        })
        .set(curtain, { autoAlpha: 0 }),
  });
}
