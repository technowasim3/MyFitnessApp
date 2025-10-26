import { callAI } from '../utils/aiService.js';
import { calculateBMI, estimateCalories } from '../utils/bmiUtils.js';

export const generateDietPlan = async (req, res) => {
  try {
    const profile = req.body;
    const bmi = calculateBMI(profile.weight_kg, profile.height_cm);
    const calories = estimateCalories(profile);

    const prompt = `User profile: age=${profile.age}, gender=${profile.gender}, bmi=${bmi}, goal=${profile.goal}, calories=${calories}, food_pref=${profile.food_preference}. Create a one-day meal plan with portions and quick recipes. Return JSON.`;
    const ai = await callAI(prompt);

    res.json({ bmi, calorie_target: calories, ai_plan: ai });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
