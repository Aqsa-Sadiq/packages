import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import OverseasSection from "./components/OverSeasSection/OverseasSection"; 
import SearchFilterBar from "./components/OverSeasSection/SearchFilterBar";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Main from "./components/Main.jsx";
import Weather from "./components/Weather";
import Location from "./components/Locations";
import User from "./components/User";
import Time from "./components/Time";
import Explorer from "./components/Explorer";




function HomePage() {
  return (
    <>
      
      
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Main />
      <OverseasSection /> 
      <SearchFilterBar /> 

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/location" element={<Location />} />
        <Route path="/user" element={<User />} />
        <Route path="/time" element={<Time />} />
        <Route path="/explorer" element={<Explorer />} /> 
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;






