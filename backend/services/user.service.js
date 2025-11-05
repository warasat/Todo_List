const User = require("../models/auth.model");

const getUser = async (userId) => {
  const user = await User.findById({ _id: userId });
  if (user) return user;
  return;
};

module.exports = {
  getUser,
};
