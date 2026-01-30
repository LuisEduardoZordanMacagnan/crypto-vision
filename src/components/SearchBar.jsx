const SearchBar = ({ setSearch }) => {
  return (
    <div className="search-input">
      <input 
        type="text" 
        placeholder="Pesquisar moeda (ex: Bitcoin)..." 
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};
export default SearchBar;