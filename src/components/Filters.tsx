import { houses } from "../data/characters";

type FiltersProps = {
  nameQuery: string;
  school: string;
  onNameChange: (value: string) => void;
  onSchoolChange: (value: string) => void;
};

function Filters({
  nameQuery,
  school,
  onNameChange,
  onSchoolChange,
}: FiltersProps) {
  return (
    <div className="filters">
      <div className="filter-group">
        <label className="filter-label" htmlFor="name-input">
          Name
        </label>
        <input
          id="name-input"
          className="filter-control"
          type="text"
          placeholder="Hermione"
          value={nameQuery}
          onChange={(e) => onNameChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="school-select">
          School
        </label>
        <select
          id="school-select"
          className="filter-control"
          value={school}
          onChange={(e) => onSchoolChange(e.target.value)}
        >
          <option value="">Choose one</option>
          {houses.map((house) => (
            <option key={house} value={house}>
              {house}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Filters;