import RecipeCard from './RecipeCard';

export default function RecipeList({ meals, loading, onSelect }) {
  if (loading) {
    return <p className="text-center text-slate-400 py-10">Loading recipes...</p>;
  }

  if (!meals || meals.length === 0) {
    return <p className="text-center text-slate-400 py-10">No recipes found. Try a different search or filter.</p>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {meals.map(meal => (
        <RecipeCard key={meal.idMeal} meal={meal} onClick={() => onSelect(meal.idMeal)} />
      ))}
    </div>
  );
}