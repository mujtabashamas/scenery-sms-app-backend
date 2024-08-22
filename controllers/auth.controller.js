const CONSTANTS = require('../constants');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');
const { v4: uuidv4 } = require('uuid');

const { getUserObject } = require('../utils');

function addDays(date, days) {
  days = parseInt(days[0]);
  var result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.getTime();
}

function addHours(date, hours) {
  hours = parseInt(hours);
  var result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result.getTime();
}

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await userModel.findOne({ email: email });
    if (user) {
      return res.status(403).json({
        message: 'User already exists',
        result: null,
      });
    }

    user = new userModel({
      email: email,
      password: password,
    });
    await user.save();

    const payload = {
      user: {
        _id: user._id,
      },
    };
    const accessToken = jwt.sign(payload, CONSTANTS.TOKEN_SECRET, {
      expiresIn: CONSTANTS.TOKEN_EXPIRY,
    });
    const refreshToken = jwt.sign(payload, CONSTANTS.REFRESH_TOKEN_SECRET, { expiresIn: CONSTANTS.REFRESH_TOKEN_EXPIRY })

    const tokenExpiry = addDays(new Date(), CONSTANTS.TOKEN_EXPIRY);
    const refreshTokenExpiry = addDays(new Date(), CONSTANTS.REFRESH_TOKEN_EXPIRY);

    let userResult = getUserObject(user);
    let result = {
      ...userResult,
      accessToken,
      refreshToken,
      tokenExpiry,
      refreshTokenExpiry,
    };

    return res.status(200).json({
      message: 'User signup successfully',
      result
    });
  } catch (err) {
    return res.status(500).json({
      message: 'Internal server error',
      result: null,
    });
  }
};

const login = async (req, res) => {
  // //console.log(req.body);
  const { email, password } = req.body; // JS object destructure
  try {
    // if user exist
    let user = await userModel.findOne({ email });
    //console.log(user);
    if (!user) {
      return res.status(400).json({
        message: 'Invalid Credentials!',
        result: false
      });
    }

    // check if password matches
    user.comparePassword(password, function (err, isMatch) {
      if (isMatch && !err) {
        //get webtoken
        const payload = {
          user: {
            _id: user._id,
          },
        };
        const accessToken = jwt.sign(payload, CONSTANTS.TOKEN_SECRET, {
          expiresIn: CONSTANTS.TOKEN_EXPIRY,
        });
        const refreshToken = jwt.sign(payload, CONSTANTS.REFRESH_TOKEN_SECRET, { expiresIn: CONSTANTS.REFRESH_TOKEN_EXPIRY })

        let tokenExpiry = addDays(new Date(), CONSTANTS.TOKEN_EXPIRY);
        let refreshTokenExpiry = addDays(new Date(), CONSTANTS.REFRESH_TOKEN_EXPIRY);

        let userResult = getUserObject(user);
        let result = {
          ...userResult,
          accessToken,
          refreshToken,
          tokenExpiry,
          refreshTokenExpiry,
        };

        return res.status(200).json({
          message: 'User login successfully',
          result
        });
      } else {
        return res.status(401).json({
          result: false,
          message: 'Wrong password.'
        });
      }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server Error", result: false });
  }
};

const checkToken = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized", result: false });
    }

    let user = getUserObject(req.user);

    return res.status(200).json({ message: "Token is valid", result: user });
  } catch (err) {
    return res.status(500).json({ message: "Server Error", result: false });
  }
}

const updateUserProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized", result: false });
    }

    let user = req.user;
    let { firstName, lastName, email, gender, dateOfBirth } = req.body;

    if (firstName && firstName !== "") user.firstName = firstName;
    if (lastName && lastName !== "") user.lastName = lastName;
    if (email && email !== "") user.email = email;
    if (gender && gender !== "") user.gender = gender;
    if (dateOfBirth && dateOfBirth !== "") user.dateOfBirth = dateOfBirth;
    await user.save();

    let userResult = getUserObject(user);
    return res.status(200).json({ message: "User profile updated successfully", result: userResult });
  } catch (err) {
    return res.status(500).json({ message: "Server Error", result: false });
  }
}

const updateUserPassword = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized", result: false });
    }

    let user = req.user;
    let { oldPassword, newPassword, confirmNewPassword } = req.body;

    user.comparePassword(oldPassword, async function (err, isMatch) {
      if (isMatch && !err) {
        if (newPassword === confirmNewPassword) {
          user.password = newPassword;
          await user.save();
        } else {
          return res.status(400).json({ message: "New password and confirm new password do not match", result: false });
        }
      } else {
        return res.status(400).json({ message: "Old password is incorrect", result: false });
      }
    });

    let userResult = getUserObject(user);
    return res.status(200).json({ message: "User password updated successfully", result: userResult });
  } catch (err) {
    return res.status(500).json({ message: "Server Error", result: false });
  }
}

module.exports = {
  register,
  login,
  checkToken,
  updateUserProfile,
  updateUserPassword,
}