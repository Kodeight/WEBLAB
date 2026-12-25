import React from 'react';
import { motion } from 'motion/react';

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
  yOffset = 22,
  stagger = 0.035,
}) => {
  const words = text.split(' ');
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      className={`inline-block max-w-full break-words ${className}`}
    >
      {words.map((word, i) => (
        <span
          key={`${i}-${word}`}
          className="inline-block mr-[0.26em] last:mr-0 align-baseline"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: yOffset },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
};
