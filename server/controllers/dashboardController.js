const Application = require('../models/Application');

const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const statusCounts = await Application.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const counts = { Saved: 0, Applied: 0, 'Online Assessment': 0, Interview: 0, Rejected: 0, Selected: 0 };
    statusCounts.forEach(({ _id, count }) => { counts[_id] = count; });
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
    const recent = await Application.find({ user: userId }).sort({ createdAt: -1 }).limit(5).select('companyName role status createdAt');
    res.json({ success: true, data: { total, counts, recent } });
  } catch (err) { next(err); }
};

module.exports = { getDashboardStats };
