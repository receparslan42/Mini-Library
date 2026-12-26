import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import BookList from "./components/BookList";
import FavoritePanel from "./components/FavoritePanel";
import './App.css'

const booksData = [
  { id: 1, title: "Intro to React", author: "D. Usta", category: "Web" },
  { id: 2, title: "Advanced JavaScript", author: "S. Kılıç", category: "Web" },
  { id: 3, title: "Data Structures", author: "A. Demir", category: "CS" },
  { id: 4, title: "Algorithms", author: "E. Kaya", category: "CS" },
  { id: 5, title: "UI/UX Basics", author: "N. Akın", category: "Design" },
];

// Lowercases and strips Turkish diacritics so "akin" matches "Akın".
const normalizeText = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");

// Saved entries are matched by id so old records show the current titles.
// Unreadable data falls back to an empty list.
const loadFavorites = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("favorites"));
    if (!Array.isArray(saved)) return [];
    return saved
      .map((f) => booksData.find((b) => b.id === f?.id))
      .filter(Boolean);
  } catch {
    return [];
  }
};

function App() {
  const [searchText, setSearchText] = useState(localStorage.getItem("searchText") || "");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    localStorage.setItem("searchText", searchText);
  }, [searchText]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id) => {
    const book = booksData.find((b) => b.id === id);
    const isFav = favorites.some((f) => f.id === id);

    setFavorites((prev) =>
      isFav ? prev.filter((f) => f.id !== id) : [...prev, book]
    );
  };

  const query = normalizeText(searchText);
  const filteredBooks = booksData
    .filter(
      (b) =>
        normalizeText(b.title).includes(query) ||
        normalizeText(b.author).includes(query)
    )
    .filter((b) => (category === "All" ? true : b.category === category))
    .map((b) => ({
      ...b,
      isFavorite: favorites.some((f) => f.id === b.id),
    }));

  return (
    <div className="app-container">
      <h1 className="app-title">Mini Library</h1>

      <div className="top-bar">
        <SearchBar searchText={searchText} setSearchText={setSearchText} />
        <CategoryFilter category={category} setCategory={setCategory} />
      </div>

      <div className="main-grid">
        <div className="book-list-container">
          <BookList books={filteredBooks} toggleFavorite={toggleFavorite} />
        </div>
        <div className="favorite-panel-container">
          <FavoritePanel favorites={favorites} toggleFavorite={toggleFavorite} />
        </div>
      </div>
    </div>
  )
}

export default App
