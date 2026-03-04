import { useState, useEffect } from 'react';
import { useInView } from '@/react-app/hooks/useTypewriter';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({ 
  end, 
  duration = 2000, 
  suffix = '', 
  className = '' 
}: AnimatedCounterProps) {
  const { ref, isInView } = useInView(0.3);
  const [count, setCount] = useState(0);

  useEffect(() => {
if (!isInView) return;

let startTime: number;
let animationFrame: number;

const animate = (timestamp: number) => {
  if (!startTime) startTime = timestamp;
  const progress = Math.min((timestamp - startTime) / duration, 1);
  
  setCount(Math.floor(progress * end));

  if (progress < 1) {
    animationFrame = requestAnimationFrame(animate);
  }
};

animationFrame = requestAnimationFrame(animate);

return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return (
<div ref={ref}>
  <span className={className}>{count}{suffix}</span>
</div>
  );
}