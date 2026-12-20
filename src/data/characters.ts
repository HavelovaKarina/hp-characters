export interface ICharacter {
  id: number;
  name: string;
  image: string;
  actor: string;
  gender: string;
  house: string;
  wandCore: string;
  alive: string;
}

export const houses = ["Gryffindor", "Slytherin", "Ravenclaw", "Hufflepuff"];

export const characters: ICharacter[] = [
  {
    id: 1,
    name: "Hermione Granger",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    actor: "Emma Watson",
    gender: "female",
    house: "Gryffindor",
    wandCore: "dragon heartstring",
    alive: "yes",
  },
  {
    id: 2,
    name: "Draco Malfoy",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    actor: "Tom Felton",
    gender: "male",
    house: "Slytherin",
    wandCore: "unicorn tail-hair",
    alive: "yes",
  },
  {
    id: 3,
    name: "Harry Potter",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    actor: "Daniel Radcliffe",
    gender: "male",
    house: "Gryffindor",
    wandCore: "phoenix feather",
    alive: "yes",
  },
  {
    id: 4,
    name: "Ron Weasley",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    actor: "Rupert Grint",
    gender: "male",
    house: "Gryffindor",
    wandCore: "unicorn tail-hair",
    alive: "yes",
  },
  {
    id: 5,
    name: "Luna Lovegood",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    actor: "Evanna Lynch",
    gender: "female",
    house: "Ravenclaw",
    wandCore: "unknown",
    alive: "yes",
  },
  {
    id: 6,
    name: "Cedric Diggory",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    actor: "Robert Pattinson",
    gender: "male",
    house: "Hufflepuff",
    wandCore: "ash",
    alive: "no",
  },
];