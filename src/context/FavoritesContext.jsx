import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('recipe-favorites', []);

  const isFavorite = (id) => favorites.some(f => f.idMeal === id);

  const toggleFavorite = (meal) => {
    setFavorites(prev =>
      prev.some(f => f.idMeal === meal.idMeal)
        ? prev.filter(f => f.idMeal !== meal.idMeal)
        : [...prev, meal]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);