import { callAI } from '../utils/aiService.js';

const basePlans = {
  'lose weight': [{name:'Jumping Jacks', duration_min:5},{name:'Bodyweight Squats', reps:15}],
  'gain muscle': [{name:'Push-ups', reps:12},{name:'Lunges', reps:12}],
  'maintain': [{name:'Walking', duration_min:20},{name:'Stretching', duration_min:10}]
};

export const generateFitnessPlan = async (req, res) => {
  try {
    const profile = req.body;
    const goal = (profile.goal || 'maintain').toLowerCase();
    const base = basePlans[goal] || basePlans['maintain'];

    const prompt = `Generate a 7-day ${goal} workout plan for a ${profile.age || 30} year old, home-friendly, no equipment. Return JSON.`;
    const ai = await callAI(prompt);

    res.json({ base_plan: base, ai_suggestions: ai });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
