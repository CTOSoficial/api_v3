const { v4: uuid } = require("uuid");
class User {
  constructor({ id = uuid(), name, email }) {
    if (!name) throw new Error("Nombre requerido");
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }
}
module.exports = User;
