import { useEffect, useState } from 'react';
import { mealApi } from '../services/mealApi';

export default function FilterBar({ onFilterCategory, activeCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    mealApi.getCategories().then(setCategories);
  }, []);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onFilterCategory('')}
        className={`px-3 py-1.5 rounded-full text-sm border transition ${
          activeCategory === ''
            ? 'bg-orange-500 text-white border-orange-500'
            : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300'
        }`}
      >
        All
      </button>
      {categories.map(cat => (
        <button
          key={cat.idCategory}
          onClick={() => onFilterCategory(cat.strCategory)}
          className={`px-3 py-1.5 rounded-full text-sm border transition ${
            activeCategory === cat.strCategory
              ? 'bg-orange-500 text-white border-orange-500'
              : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300'
          }`}
        >
          {cat.strCategory}
        </button>
      ))}
    </div>
  );
}