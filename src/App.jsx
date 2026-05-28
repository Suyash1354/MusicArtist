  import React, { useRef } from "react";
  import { Navbar } from "./componets/Navbar";
  import Home from "./pages/Home";
  import Albums from "./pages/Albums";
  import Latest from "./pages/Latest";
  import Popular from "./pages/Popular";
import CustomCursor from "./componets/CustomCursor";

  const App = () => {
    // Navbar animation ref
    const navbarRef = useRef(null);

    // Section refs
    const homeRef = useRef(null);
    const albumsRef = useRef(null);
    const latestRef = useRef(null);
    const popularRef = useRef(null);

    return (

      <div className="min-h-screen bg-[#080808] overflow-hidden">

        <CustomCursor/>
        <Navbar
          ref={navbarRef}
          refs={{
            homeRef,
            albumsRef,
            latestRef,
            popularRef,
          }}
        />

        <div >
          <Home  />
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
    );
  };

  export default App;