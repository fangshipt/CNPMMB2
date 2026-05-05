import express from "express";

const configViewEngine = (app) => {
  // thư mục chứa file tĩnh (css, img, js)
  app.use(express.static("./src/public"));

  // dùng EJS
  app.set("view engine", "ejs");

  // thư mục chứa view
  app.set("views", "./src/views");
};

export default configViewEngine;