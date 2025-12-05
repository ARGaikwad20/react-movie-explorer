import { search } from "@assets";
import { useProps } from "@contexts";

const Search = () => {
  const { searchTerm, setSearchTerm } = useProps();

  return (
    <div className="search">
      <div>
        <img src={search} alt="search_ico" />
        <input
          type="text"
          placeholder="Search through thousands of movies..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
