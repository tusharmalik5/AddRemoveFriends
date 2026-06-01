let h3 = document.querySelector("h3");
let btn = document.querySelector("button");

let check = 0;

btn.addEventListener("click", function () {
  if (check == 0) {
    h3.innerHTML = "Friends";
    h3.style.color = "green";
    btn.innerHTML = "Remove Friend";
    btn.style.backgroundColor = "red";
    check = 1;
  } else {
    h3.innerHTML = "Stranger";
    h3.style.color = "#ff4d6d";
    btn.innerHTML = "Add Friend";
    btn.style.backgroundColor = "green";
    check = 0;
  }
});