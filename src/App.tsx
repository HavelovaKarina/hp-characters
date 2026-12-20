import { useState } from "react";
import { characters } from "./data/characters";
import Filters from "./components/Filters";
import CharacterGrid from "./components/CharacterGrid";
import "./App.css";

function App() {
  const [nameQuery, setNameQuery] = useState("");
  const [school, setSchool] = useState("");

  const filteredCharacters = characters.filter((character) => {
    const matchesName = character.name
      .toLowerCase()
      .includes(nameQuery.trim().toLowerCase());
    const matchesSchool = !school || character.house === school;
    return matchesName && matchesSchool;
  });

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <h1 className="title">Harry Potter</h1>
          <p className="subtitle">
            View all characters from the Harry Potter universe
          </p>

          <Filters
            nameQuery={nameQuery}
            school={school}
            onNameChange={setNameQuery}
            onSchoolChange={setSchool}
          />
        </header>

        <main className="main">
          <CharacterGrid items={filteredCharacters} />
        </main>
      </div>
    </div>
  );
}

export default App;