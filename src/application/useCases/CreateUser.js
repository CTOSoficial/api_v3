const User = require("../../domain/entities/User");
const Email = require("../../domain/valueObjects/Email");

class CreateUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  execute({ name, email }) {
    const emailVO = new Email(email);
    const user = new User({ name, email: emailVO.value });
    return this.userRepository.save(user);
  }
}
module.exports = CreateUser;
