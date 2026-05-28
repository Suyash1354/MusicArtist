import React, { useRef, useState, useEffect } from "react";
import { Navbar } from "./componets/Navbar";
import Home from "./pages/Home";
import Albums from "./pages/Albums";
import Latest from "./pages/Latest";
import Popular from "./pages/Popular";
import CustomCursor from "./componets/CustomCursor";

const App = () => {
  // 1. Add loading state
  const [isLoading, setIsLoading] = useState(true);

  // Navbar animation ref
  const navbarRef = useRef(null);

  // Section refs
  const homeRef = useRef(null);
  const albumsRef = useRef(null);
  const latestRef = useRef(null);
  const popularRef = useRef(null);

  // 2. Listen for full page load
  useEffect(() => {
    const handleLoad = () => {
      // Adding a small delay makes the transition feel smoother
      setTimeout(() => {
        setIsLoading(false);
      }, 500); 
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  return (
    <>
      {/* 3. Simple Full-Screen Loader */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]">
          <h1 className="text-white font-[LeagueGothic-CondensedRegular] text-4xl uppercase tracking-widest animate-pulse">
            Loading...
          </h1>
        </div>
      )}

      <div className="min-h-screen bg-[#080808] overflow-hidden">
        <CustomCursor />
        
        <Navbar
          ref={navbarRef}
          refs={{
            homeRef,
            albumsRef,
            latestRef,
            popularRef,
          }}
        />

        <div>
          {/* 4. Pass startAnimation prop down to Home */}
          <Home startAnimation={!isLoading} />
        </div>

        <div ref={albumsRef}>
          <Albums />
        </div>

        <div ref={latestRef}>
          <Latest />
        </div>

        <div ref={popularRef}>
          <Popular />
        </div>
      </div>
    </>
  );
};

export default App;