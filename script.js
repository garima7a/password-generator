function generatePassword() {

  let letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let numbers = "0123456789";
  let symbols = "!#$%&()*+";

  let usr_letters = document.getElementById("letters").value;
  let usr_symbols = document.getElementById("symbols").value;
  let usr_numbers = document.getElementById("numbers").value;

  let passwordList = [];

  for (let i = 0; i < usr_letters; i++) {
    passwordList.push(letters[Math.floor(Math.random() * letters.length)]);
  }

  for (let i = 0; i < usr_symbols; i++) {
    passwordList.push(symbols[Math.floor(Math.random() * symbols.length)]);
  }

  for (let i = 0; i < usr_numbers; i++) {
    passwordList.push(numbers[Math.floor(Math.random() * numbers.length)]);
  }

  passwordList.sort(() => Math.random() - 0.5);

  let password = passwordList.join("");

  document.getElementById("result").textContent = "Your password: " + password;
}