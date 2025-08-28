
import React from "react";
import Myhead from "./composants/Myhead/Myhead.jsx";
import "./App.css";
import Myhero from "./composants/Myhero/Myhero.jsx";
import Categories from "./composants/Categories/Categories.jsx"
import About from "./composants/About/About.jsx";
import Footer from "./composants/Footer/Footer";




function App() {
  return (
     <>
      <div className="App">
        <Myhead />
        <Myhero />
        <Categories />
        <About />
      </div>
      <Footer /> {/* En dehors de .App */}
    </>
  );
}

export default App;
