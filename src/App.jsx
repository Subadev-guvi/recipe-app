import { useEffect, useState } from 'react';
import { FavoritesProvider } from './context/FavoritesContext';
import { mealApi } from './services/mealApi';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import RecipeList from './components/RecipeList';
import RecipeModal from './components/RecipeModal';
import { useFavorites } from './context/FavoritesContext';

function AppContent() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('chicken'); // default load
  const [selectedMealId, setSelectedMealId] = useState(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const { favorites } = useFavorites();

  // Re-fetch whenever search or category changes
  useEffect(() => {
    setLoading(true);
    const fetchMeals = async () => {
      let data;
      if (activeCategory) {
        data = await mealApi.filterByCategory(activeCategory);
      } else {
        data = await mealApi.searchByName(searchQuery);
      }
      setMeals(data);
      setLoading(false);
    };
    fetchMeals();
  }, [searchQuery, activeCategory]);

  const handleSearch = (query) => {
    setActiveCategory(''); // reset category filter when searching by name
    setSearchQuery(query || 'chicken');
  };

  const handleFilterCategory = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-slate-800">🍽️ Recipe Explorer</h1>

        <div className="flex flex-col md:flex-row md:items-center gap-4">
  <SearchBar onSearch={handleSearch} />
  <button
    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
    className={`px-4 py-2 rounded-lg text-sm font-medium border ${
      showFavoritesOnly ? 'bg-red-500 text-white border-red-500' : 'bg-white text-slate-600 border-slate-200'
    }`}
  >
    {showFavoritesOnly ? '❤️ Showing Favorites' : '🤍 Show Favorites'}
  </button>
</div>

        <FilterBar onFilterCategory={handleFilterCategory} activeCategory={activeCategory} />

        <RecipeList
  meals={showFavoritesOnly ? favorites : meals}
  loading={showFavoritesOnly ? false : loading}
  onSelect={setSelectedMealId}
/>
      </div>

      {selectedMealId && (
        <RecipeModal mealId={selectedMealId} onClose={() => setSelectedMealId(null)} />
      )}
    </div>
  );
}

function App() {
  return (
    <FavoritesProvider>
      <AppContent />
    </FavoritesProvider>
  );
}

export default App;