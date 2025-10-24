import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Location from "./components/Location";
import Featured from "./components/Featured";
import AppDownload from "./components/AppDownload";
import Partners from "./components/Partners";
import Footer from "./components/Footer";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Categories />
      <Location />
      <Featured />
      <AppDownload />
      <Partners />
      <Footer />
    </>
  );
}

export default App;
