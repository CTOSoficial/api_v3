class UserController {
  constructor(createUserUseCase, userRepository) {
    this.createUserUseCase = createUserUseCase;
    this.userRepository = userRepository;
    this.createUser = this.createUser.bind(this);
    this.getUsers = this.getUsers.bind(this);
  }
  createUser(req, res) {
    try {
      const user = this.createUserUseCase.execute(req.body);
      res.status(201).json(user);
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  }
  getUsers(req, res) {
    res.json(this.userRepository.findAll());
  }
}
module.exports = UserController;
