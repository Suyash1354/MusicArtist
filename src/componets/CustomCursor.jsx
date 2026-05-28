import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursor = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
   
      gsap.to(cursor.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: "power3.out", 
      });

  
      gsap.to(cursor.current, {
        scale: 1.5, 
        duration: 0.2,
        
      });

      
      clearTimeout(timeoutRef.current);
      
      timeoutRef.current = setTimeout(() => {
        gsap.to(cursor.current, {
          scale: 1, // Returns to normal size
          duration: 0.3,
          ease: "power2.out",
        });
      }, 100); 
    };

    window.addEventListener("mousemove", handleMouseMove);


    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div 
  className='hidden lg:block'
  ref={cursor} 
  style={{
    width: '20px',
    height: '20px',
    backgroundColor: 'white',
    borderRadius: '50%',
    position: 'fixed',
    top: 0,
    left: 0,
    pointerEvents: 'none', 
    transform: 'translate(-50%, -50%)', 
    zIndex: 9999
  }}
/>
  );
}