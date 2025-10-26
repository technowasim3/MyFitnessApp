import User from '../models/User.js';

export const createOrUpdateUser = async (req, res) => {
  try {
    const data = req.body;
    if (!data.email) {
      const user = await User.create(data);
      return res.json({ message: 'Profile saved', data: user });
    }
    const user = await User.findOneAndUpdate({ email: data.email }, data, { upsert: true, new: true });
    res.json({ message: 'Profile saved', data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email }).select('-__v');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
