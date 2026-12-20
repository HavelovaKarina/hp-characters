import type { ICharacter } from "../data/characters";

type CharacterCardProps = {
  character: ICharacter;
};

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
      <rect width="100%" height="100%" fill="#d9e2ec"/>
      <circle cx="300" cy="150" r="65" fill="#829ab1"/>
      <path d="M170 380c0-72 58-120 130-120s130 48 130 120" fill="#829ab1"/>
    </svg>`
  );

function CharacterCard({ character }: CharacterCardProps) {
  return (
    <article className="card">
      <img
        className="card-image"
        src={character.image}
        alt={character.name}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className="card-body">
        <h2 className="card-name">{character.name}</h2>
        <p className="card-info">Actor: {character.actor}</p>
        <p className="card-info">Gender: {character.gender}</p>
        <p className="card-info">House: {character.house}</p>
        <p className="card-info">Wand core: {character.wandCore}</p>
        <p className="card-info">Alive: {character.alive}</p>
      </div>
    </article>
  );
}

export default CharacterCard;