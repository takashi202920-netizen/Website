import { useTypewriter, useInView } from '@/react-app/hooks/useTypewriter';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
  as?: 'p' | 'h1' | 'h2' | 'h3' | 'span';
}

export function TypewriterText({ 
  text, 
  speed = 25, 
  className = '', 
  as: Component = 'p' 
}: TypewriterTextProps) {
  const { ref, isInView } = useInView(0.2);
  const { displayedText } = useTypewriter(text, speed, isInView);

  return (
<div ref={ref}>
  <Component className={className}>
    {displayedText}
    {displayedText.length < text.length && (
      <span className="animate-pulse">|</span>
    )}
  </Component>
</div>
  );
}