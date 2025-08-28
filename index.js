//1-masala//

let password = {
  username: "Azimxon",
  password1: "Azim1234",

  set setPassword(newPassword) {
    if (newPassword === this.password1) {
      console.log("Eski parol bilan bir xil");
    } else {
      this.password1 = newPassword;
      console.log("Yangi parol o‘rnatildi!");
    }
  },

  get getPassword() {
    return this.password1;
  },
};

console.log("Eski parol: " + password.getPassword);

password.setPassword = "Azim1234";

console.log("Yangi parol: " + password.getPassword);

// 2-masala//

let a, b;

function setValues(x, y) {
  a = x;
  b = y;
}

function sum() {
  return a + b;
}

function subtract() {
  return a - b;
}

function multi() {
  return a * b;
}

function divide() {
  return a / b;
}

setValues(6, 3);
console.log("Sum: " + sum());
console.log("Subtract: " + subtract());
console.log("Multiply: " + multi());
console.log("Divide: " + divide());

/* (TEST)
//   get oldPa
// ssword() {
//     return "Eski parol: " + this.password1;
//   },

//   set newPassword(newpassword) {
//     if (this.oldPassword === this.newPassword) {
//       console.log("Eski parol bilan birxil");
//       return;
//     } else {
//       this.password1 = newpassword;
//       return "Yangi parol: " + newpassword;
//     }
//   },
// };

// console.log(password.oldPassword);
// console.log(password.newPassword);
// password.newPassword = "Azim1234";

// let password = {
//   password1: "Azim1234",

//   getOldPassword() {
//     return "Eski parol: " + this.password1;
//   },

//   updatePassword(newPassword) {
//     if (newPassword === this.password1) {
//       console.log("Eski parol bilan birxil");
//       return;
//     }
//     this.password1 = newPassword;
//     return "Yangi parol: " + this.newPassword;
//   },
// };
// password.updatePassword("Azim1234");
*/
