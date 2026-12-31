function joinTournament() {
  alert("Welcome to AK GAMING ARENA!");
}
// MODERATOR LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").textContent =
      "Authentication is not connected yet.";
  });
}
