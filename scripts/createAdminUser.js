const CONSTANTS = require('../constants');
const mongoose = require('mongoose');
mongoose.set('strictQuery', false);

const userModel = require('../models/user.model');

const email = "user@example.com";
const password = "REDACTED";

(async () => {
  mongoose
    .connect(CONSTANTS.MONGODB_URI)
    .then(async () => {
      let userExist = await userModel.findOne({ email: email });
      if (userExist) {
        console.log("Admin already exists");
        process.exit(0);
      }

      let user = new userModel({
        firstName: "Admin",
        lastName: "User",
        email: email,
        password: password,
        role: "admin",
        isVerified: true,
        isBlocked: false,
      });
      await user.save();

      console.log("Admin created successfully");

      process.exit(0);
    },
      (err) => {
        console.log(err);
        process.exit(1);
      });
})();