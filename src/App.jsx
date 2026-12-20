import React from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About1 from "./components/About1";
import TimeLine from "./components/TimeLine";
import StatsAndWinners from "./components/StatsAndWinners";
import PastInvestors from "./components/PastInvestors";
import PastSpeakers from "./components/PastSpeakers";
import PartnersAndSponsors from "./components/PartnersAndSponsors";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="page-top">
        <Navbar />
        <main>
          <Home />
          <About1 />
          <TimeLine />
          <StatsAndWinners />
          <PastInvestors />
          <PastSpeakers />
          <PartnersAndSponsors />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
