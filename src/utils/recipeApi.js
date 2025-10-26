import axios from 'axios';

const SPOON_URL = 'https://api.spoonacular.com';

export const findRecipes = async (ingredients = []) => {
  const q = ingredients.join(',');
  const url = `${SPOON_URL}/recipes/findByIngredients`;
  const res = await axios.get(url, { params: { ingredients: q, number: 6, apiKey: process.env.SPOONACULAR_KEY }});
  return res.data;
};

export const getRecipeDetail = async (id) => {
  const url = `${SPOON_URL}/recipes/${id}/information`;
  const res = await axios.get(url, { params: { includeNutrition: true, apiKey: process.env.SPOONACULAR_KEY }});
  return res.data;
};
