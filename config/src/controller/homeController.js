import db from "../models/index.js";
import CRUDService from "../services/CRUDService.js";

// homepage
const getHomePage = async (req, res) => {
  try {
    let data = await db.User.findAll();
    return res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.log(e);
  }
};

// about
const getAboutPage = (req, res) => {
  return res.render("test/about.ejs");
};

// form CRUD
const getCRUD = (req, res) => {
  return res.render("crud.ejs");
};

// CREATE
const postCRUD = async (req, res) => {
  await CRUDService.createNewUser(req.body);
  return res.redirect("/get-crud"); // chuẩn hơn send
};

// READ ALL
const getFindAllCrud = async (req, res) => {
  let data = await CRUDService.getAllUser();

  return res.render("users/findAllUser.ejs", {
    datalist: data,
  });
};

// EDIT (load data)
const getEditCRUD = async (req, res) => {
  let id = req.query.id;

  if (id) {
    let userData = await CRUDService.getUserInfoById(id);
    return res.render("users/editUser.ejs", {
      data: userData,
    });
  }

  return res.send("User not found");
};

// UPDATE
const putCRUD = async (req, res) => {
  let data = req.body;

  let allUsers = await CRUDService.updateUser(data);

  return res.render("users/findAllUser.ejs", {
    datalist: allUsers,
  });
};

// DELETE
const deleteCRUD = async (req, res) => {
  let id = req.query.id;

  if (id) {
    await CRUDService.deleteUserById(id);
    return res.redirect("/get-crud");
  }

  return res.send("User not found");
};

export default {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};