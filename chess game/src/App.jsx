import React from "react";
import "./App.css";
import Header from "./components/header/header.jsx";
import FullGame from "./components/full-game/FullGame.jsx";
import Footer from "./components/footer/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <FullGame />
      <Footer />
    </>
  );
}

export default App;
