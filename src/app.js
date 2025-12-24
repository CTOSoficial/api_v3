const express = require("express");
const InMemoryUserRepository = require("./infrastructure/repositories/InMemoryUserRepository");
const CreateUser = require("./application/useCases/CreateUser");
const UserController = require("./interfaces/http/controllers/UserController");
const userRoutes = require("./interfaces/http/routes/user.routes");

const app = express();
app.use(express.json());

const userRepository = new InMemoryUserRepository();
const createUserUseCase = new CreateUser(userRepository);
const userController = new UserController(createUserUseCase, userRepository);

app.use("/api/v1", userRoutes(userController));
module.exports = app;
