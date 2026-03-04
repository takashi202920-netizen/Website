import { useState, useEffect, useRef } from 'react';

export function useTypewriter(text: string, speed: number = 30, startTyping: boolean = true) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
if (!startTyping) {
  setDisplayedText('');
  indexRef.current = 0;
  setIsComplete(false);
  return;
}

if (indexRef.current >= text.length) {
  setIsComplete(true);
  return;
}

const timer = setInterval(() => {
  if (indexRef.current < text.length) {
    setDisplayedText(text.slice(0, indexRef.current + 1));
    indexRef.current += 1;
  } else {
    setIsComplete(true);
    clearInterval(timer);
  }
}, speed);

return () => clearInterval(timer);
  }, [text, speed, startTyping]);

  return { displayedText, isComplete };
}

export function useInView(threshold: number = 0.3) {
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting && !hasAnimated) {
      setIsInView(true);
      setHasAnimated(true);
    }
  },
  { threshold }
);

if (ref.current) {
  observer.observe(ref.current);
}

return () => observer.disconnect();
  }, [threshold, hasAnimated]);

  return { ref, isInView };
}