const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const container = document.querySelector(".login-container");

let popupShown = false;

loginBtn.addEventListener("mouseover", () => {
  // Check if fields are empty
  if (username.value.trim() === "" || password.value.trim() === "") {
    if (!popupShown) {
      alert("Until you enter credentials we are not letting you touch that");
      popupShown = true; // Show only once
    }

    // Calculate random position inside container
    const maxX = container.clientWidth - loginBtn.clientWidth - 20;
    const maxY = container.clientHeight - loginBtn.clientHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    loginBtn.style.left = randomX + "px";
    loginBtn.style.top = randomY + "px";
    loginBtn.style.transform = "none"; // cancel center transform
  }
});
