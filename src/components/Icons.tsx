import { LucideProps } from 'lucide-react';

export function ArrowForward(props: LucideProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={props.size || 24} 
      height={props.size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}

export function Google(props: LucideProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={props.size || 24} 
      height={props.size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12s4.48 10 10 10c1.38 0 2.7-.28 3.91-.78M22 12l-7 7m7-7-7-7"/>
    </svg>
  );
}

export function Apple(props: LucideProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={props.size || 24} 
      height={props.size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M12 20.94c1.88 0 3.05-.76 4.31-.76s2.35.76 4.31.76c2.44 0 3.8-1.57 3.8-3.04 0-4.63-3.64-5.46-4.57-5.46-1.54 0-2.81 1.07-4.14 1.07s-2.61-1.07-4.14-1.07c-3.14 0-6.17 2.12-6.17 6.46 0 3.2 2.37 5.04 4.6 5.04zm-.54-15c0-1.85 1.5-3.34 3.33-3.34h.67c0 1.85-1.5 3.34-3.33 3.34h-.67z"/>
    </svg>
  );
}
