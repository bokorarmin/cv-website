import { Box, BoxProps } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

interface RevealProps extends BoxProps {
  delay?: number;
  /** Animate on page load with pure CSS (for above-the-fold content, works before hydration). */
  immediate?: boolean;
}

/** Fades and lifts its children into place the first time they scroll into view. */
export const Reveal = ({
  delay = 0,
  immediate = false,
  children,
  sx,
  ...rest
}: RevealProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || immediate) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const style = immediate
    ? {
        animation: `fadeUp 1s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}s both`,
      }
    : {
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(28px)',
        transition: `opacity 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}s, transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}s`,
      };

  return (
    <Box ref={ref} sx={[style, ...(Array.isArray(sx) ? sx : [sx])]} {...rest}>
      {children}
    </Box>
  );
};
