const UserRepository = require("../../domain/repositories/UserRepository");
class InMemoryUserRepository extends UserRepository {
  constructor() {
    super();
    this.users = [];
  }
  save(user) { this.users.push(user); return user; }
  findById(id) { return this.users.find(u => u.id === id); }
  findAll() { return this.users; }
}
module.exports = InMemoryUserRepository;
