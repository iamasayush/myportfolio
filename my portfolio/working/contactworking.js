document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("userName").value.trim();
  const message = document.getElementById("userMessage").value.trim();
  const status = document.getElementById("form-status");

  if (name === "" || message === "") {
    status.textContent = "Please fill in all fields.";
    status.style.color = "red";
    return;
  }

  status.textContent = "Message sent successfully!";
  status.style.color = "green";

  document.getElementById("messageForm").reset();
});
