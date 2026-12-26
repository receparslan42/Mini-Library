function SearchBar({ searchText, setSearchText }) {
    return (
        <input
            type="text"
            aria-label="Search by title or author"
            placeholder="Search by title or author..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-bar"
        />
    );
}

export default SearchBar;
