export const calculateBMI = (weight_kg, height_cm) => {
  const h = height_cm / 100;
  if (!h || !weight_kg) return null;
  return +(weight_kg / (h * h)).toFixed(2);
};

export const estimateCalories = ({ weight_kg, height_cm, age=30, gender='male', activity='low', goal='maintain' }) => {
  const w = weight_kg, h = height_cm, a = age;
  let bmr;
  if (gender === 'male') bmr = 10*w + 6.25*h - 5*a + 5;
  else bmr = 10*w + 6.25*h - 5*a - 161;
  const factors = { low:1.2, medium:1.375, high:1.55 };
  const maintenance = Math.round(bmr * (factors[activity] || 1.2));
  if (goal === 'lose weight') return maintenance - 300;
  if (goal === 'gain muscle') return maintenance + 300;
  return maintenance;
};
