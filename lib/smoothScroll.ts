import { easeOutExpo, tween } from "./tween";

/**
 * Port of the original header smooth scroll: 750ms easeOutExpo with a
 * 120px desktop / 20px mobile offset. Native hash navigation is prevented.
 */
export function initSmoothScroll(): () => void {
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
  );
  const listeners: Array<{
    element: HTMLAnchorElement;
    handler: (event: MouseEvent) => void;
  }> = [];

  links.forEach((element) => {
    const href = element.getAttribute("href");
    if (!href) return;

    const handler = (event: MouseEvent) => {
      const offset = window.outerWidth > 1023 ? 120 : 20;
      let target = 0;

      if (href.length > 1) {
        const targetElement = document.querySelector<HTMLElement>(href);
        if (targetElement) {
          const rect = targetElement.getBoundingClientRect();
          const scrollTop =
            document.documentElement.scrollTop || document.body.scrollTop;
          target = rect.top + scrollTop - offset;
        }
      }

      const start =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      const distance = target - start;

      tween({
        duration: 750,
        easing: easeOutExpo,
        onUpdate: (progress) => {
          window.scrollTo(0, start + distance * progress);
        },
      });

      event.preventDefault();
    };

    element.addEventListener("click", handler, false);
    listeners.push({ element, handler });
  });

  return () => {
    listeners.forEach(({ element, handler }) => {
      element.removeEventListener("click", handler, false);
    });
  };
}
