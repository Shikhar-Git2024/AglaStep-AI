const getHealth = (req, res) => {
  return res.status(200).json({
    status: 'ok',
    service: 'agla-step-ai-backend',
  });
};

module.exports = {
  getHealth,
};
