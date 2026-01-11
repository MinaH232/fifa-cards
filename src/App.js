import React from "react";
import PlayersList from "./PlayersList";
import AppNavbar from "./Navbar";

function App() {
  return (
    <div className="App">
      <AppNavbar />
      <h1 style={{ textAlign: "center", margin: "20px" }}>FIFA Player Cards</h1>
      <PlayersList />
    </div>
  );
}

export default App;
