import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AnimatedTextProps {
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  delay?: number;
  blurAmount?: number;
  yOffset?: number;
  stagger?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  tag: Tag = 'h2',
  delay = 0,
  blurAmount = 16,
  yOffset = 32,
  stagger = 0.045,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const el = containerRef.current;
    const words = el.querySelectorAll<HTMLElement>('.anim-word');

    // Initial state: cinematic blur, translate down, hidden
    gsap.set(words, {
      opacity: 0,
      y: yOffset,
      filter: `blur(${blurAmount}px)`,
      willChange: 'transform, opacity, filter',
    });

    let hasAnimated = false;

    const triggerAnimation = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      gsap.to(words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        stagger,
        delay,
        ease: 'power3.out',
        clearProps: 'willChange',
      });
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerAnimation();
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      observer.observe(el);

      // Failsafe timer so text is never stuck hidden
      const fallbackTimer = setTimeout(triggerAnimation, 2000);

      return () => {
        clearTimeout(fallbackTimer);
        observer.disconnect();
      };
    } else {
      triggerAnimation();
    }
  }, [text, delay, blurAmount, yOffset, stagger]);

  const words = text.split(' ');

  return (
    // @ts-expect-error dynamic tag ref
    <Tag ref={containerRef} className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="inline-block whitespace-nowrap mr-[0.26em]">
          <span className="anim-word inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  );
};
