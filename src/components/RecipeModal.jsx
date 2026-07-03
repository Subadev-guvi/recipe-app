import { useEffect, useState } from 'react';
import { mealApi } from '../services/mealApi';
import { useFavorites } from '../context/FavoritesContext';

export default function RecipeModal({ mealId, onClose }) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    setLoading(true);
    mealApi.getById(mealId).then(data => {
      setMeal(data);
      setLoading(false);
    });
  }, [mealId]);

  // Extract ingredients + measures (API stores them as strIngredient1..20 / strMeasure1..20)
  const getIngredients = (meal) => {
    const list = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        list.push({ ingredient, measure });
      }
    }
    return list;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        {loading || !meal ? (
          <p className="text-center py-20 text-slate-400">Loading details...</p>
        ) : (
          <>
            <div className="relative">
              <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-56 object-cover rounded-t-xl" />
              <button
                onClick={onClose}
                className="absolute top-3 right-3 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center text-lg"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">{meal.strMeal}</h2>
                  <p className="text-sm text-orange-500 font-medium">
                    {meal.strCategory} · {meal.strArea}
                  </p>
                </div>
                <button
                  onClick={() => toggleFavorite(meal)}
                  className="text-2xl"
                  title="Toggle favorite"
                >
                  {isFavorite(meal.idMeal) ? '❤️' : '🤍'}
                </button>
              </div>

              <div>
                <h3 className="font-semibold text-slate-700 mb-2">Ingredients</h3>
                <ul className="grid grid-cols-2 gap-1 text-sm text-slate-600">
                  {getIngredients(meal).map((item, idx) => (
                    <li key={idx}>• {item.ingredient} — {item.measure}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-slate-700 mb-2">Instructions</h3>
                <p className="text-sm text-slate-600 whitespace-pre-line">{meal.strInstructions}</p>
              </div>

              {meal.strYoutube && (
  <a
    href={meal.strYoutube}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
  >
    ▶ Watch Video
  </a>
)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}