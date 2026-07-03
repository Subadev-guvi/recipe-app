import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const mealApi = {
  searchByName: async (query) => {
    const res = await axios.get(`${BASE_URL}/search.php`, { params: { s: query } });
    return res.data.meals || [];
  },

  filterByCategory: async (category) => {
    const res = await axios.get(`${BASE_URL}/filter.php`, { params: { c: category } });
    return res.data.meals || [];
  },

  filterByIngredient: async (ingredient) => {
    const res = await axios.get(`${BASE_URL}/filter.php`, { params: { i: ingredient } });
    return res.data.meals || [];
  },

  getById: async (id) => {
    const res = await axios.get(`${BASE_URL}/lookup.php`, { params: { i: id } });
    return res.data.meals ? res.data.meals[0] : null;
  },

  getCategories: async () => {
    const res = await axios.get(`${BASE_URL}/categories.php`);
    return res.data.categories || [];
  },

  getAllByFirstLetter: async (letter) => {
    const res = await axios.get(`${BASE_URL}/search.php`, { params: { f: letter } });
    return res.data.meals || [];
  },
};