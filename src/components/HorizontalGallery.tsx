import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface Item { title: string; src: string; color: string }

export default function HorizontalGallery({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 0.6,
          end: () => '+=' + dist(),
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="hg-root">
      <div ref={track} className="hg-track">
        {items.map((it, i) => (
          <figure
            key={it.src || i}
            className="hg-card"
            style={{
              background: it.src
                ? `center/cover url(${it.src})`
                : `linear-gradient(135deg, ${it.color}, #14102b)`,
              transform: `rotate(${i % 2 ? 2 : -2}deg)`,
            }}
          >
            {it.title && <figcaption>{it.title}</figcaption>}
          </figure>
        ))}
      </div>
    </div>
  );
}
