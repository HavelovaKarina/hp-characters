import type { ICharacter } from "../data/characters";
import CharacterCard from "./CharacterCard";

type CharacterGridProps = {
  items: ICharacter[];
};

function CharacterGrid({ items }: CharacterGridProps) {
  if (items.length === 0) {
    return <p className="empty-message">No characters found</p>;
  }

  return (
    <div className="cards-grid">
      {items.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}

export default CharacterGrid;