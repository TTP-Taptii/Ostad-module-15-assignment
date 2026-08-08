// @route   GET /api/dashboard
// @desc    Protected route, returns welcome dashboard message
const getDashboard = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to your dashboard.",
  });
};

module.exports = { getDashboard };
