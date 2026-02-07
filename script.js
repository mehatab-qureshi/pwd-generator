let box = document.querySelector(".box");
let pwdfield = document.querySelector(".pwdfield");

box.addEventListener("click", (e) => {
  e.preventDefault();
  otpGen(5);
});

function otpGen(num) {
  let otp = "";

  for (let i = 0; i < num; i++) {
    otp += Math.floor(Math.random() * 10);
    pwdfield.value = otp;
  }
  // setTimeout(() => {
  //   pwdfield.value = "";
  // }, 5000);
}
