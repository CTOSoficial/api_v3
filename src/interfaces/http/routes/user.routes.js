const express = require("express");
module.exports = (controller) => {
  const router = express.Router();
  router.post("/users", controller.createUser);
  router.get("/users", controller.getUsers);
  return router;
};
