import bcrypt from "bcryptjs";
import db from "../models/index.js";

const salt = bcrypt.genSaltSync(10);

// hash password
const hashUserPassword = async (password) => {
  try {
    let hashPassword = await bcrypt.hash(password, salt);
    return hashPassword;
  } catch (e) {
    throw e;
  }
};

// CREATE
const createNewUser = async (data) => {
  try {
    let hashPassword = await hashUserPassword(data.password);

    await db.User.create({
      email: data.email,
      password: hashPassword,
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phoneNumber: data.phoneNumber,
      gender: data.gender === "1" ? true : false,
      roleId: data.roleId,
    });

    return "OK create user";
  } catch (e) {
    throw e;
  }
};

// READ ALL
const getAllUser = async () => {
  try {
    let users = await db.User.findAll({ raw: true });
    return users;
  } catch (e) {
    throw e;
  }
};

// READ ONE
const getUserInfoById = async (userId) => {
  try {
    let user = await db.User.findOne({
      where: { id: userId },
      raw: true,
    });
    return user || {};
  } catch (e) {
    throw e;
  }
};

// UPDATE
const updateUser = async (data) => {
  try {
    let user = await db.User.findOne({
      where: { id: data.id },
    });

    if (user) {
      user.firstName = data.firstName;
      user.lastName = data.lastName;
      user.address = data.address;

      await user.save();

      return await db.User.findAll({ raw: true });
    }

    return [];
  } catch (e) {
    throw e;
  }
};

// DELETE
const deleteUserById = async (userId) => {
  try {
    let user = await db.User.findOne({
      where: { id: userId },
    });

    if (user) {
      await user.destroy();
    }

    return "deleted";
  } catch (e) {
    throw e;
  }
};

export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
};