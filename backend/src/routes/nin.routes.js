const { Router } = require("express");
const ninController = require("../controllers/nin.controller");

const ninRouter = Router();

ninRouter
  .get("/", ninController.getAllNins)
  .get("/verify-nin/:nin", ninController.verifyNin)
  .post("/", ninController.createNinForUser);

module.exports = ninRouter;
