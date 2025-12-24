class Email {
  constructor(value) {
    if (!value || !value.includes("@")) throw new Error("Email inválido");
    this.value = value;
  }
}
module.exports = Email;
