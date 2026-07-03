import { useFavorites } from '../context/FavoritesContext';

export default function RecipeCard({ meal, onClick }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(meal.idMeal);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
    >
      <div className="relative">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-40 object-cover" />
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(meal); }}
          className="absolute top-2 right-2 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center text-lg"
          title="Toggle favorite"
        >
          {favorited ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-slate-800 text-sm line-clamp-1">{meal.strMeal}</h3>
        {meal.strCategory && (
          <span className="text-xs text-orange-500 font-medium">{meal.strCategory}</span>
        )}
      </div>
    </div>
  );
}