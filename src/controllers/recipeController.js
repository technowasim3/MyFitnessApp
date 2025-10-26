import { findRecipes, getRecipeDetail } from '../utils/recipeApi.js';

export const findRecipesHandler = async (req, res) => {
  try {
    const { ingredients } = req.body;
    if (!ingredients || !Array.isArray(ingredients)) return res.status(400).json({ error: 'ingredients array required' });
    const data = await findRecipes(ingredients);
    const recipes = data.map(r => ({
      id: r.id, title: r.title, image: r.image,
      usedIngredients: r.usedIngredients || [], missedIngredients: r.missedIngredients || []
    }));
    res.json({ recipes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getRecipeDetailHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await getRecipeDetail(id);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
