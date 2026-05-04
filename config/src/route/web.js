import express from "express";
import homeController from "../controller/homeController.js";

const router = express.Router();

const initWebRoutes = (app) => {

  // test
  router.get("/", (req, res) => {
    return res.send("Hello");
  });

  // render page
  router.get("/home", homeController.getHomePage);
  router.get("/about", homeController.getAboutPage);

  // CRUD
  router.get("/crud", homeController.getCRUD);
  router.post("/post-crud", homeController.postCRUD);
  router.get("/get-crud", homeController.getFindAllCrud);
  router.get("/edit-crud", homeController.getEditCRUD);
  router.post("/put-crud", homeController.putCRUD);
  router.get("/delete-crud", homeController.deleteCRUD);

  return app.use("/", router);
};

export default initWebRoutes;