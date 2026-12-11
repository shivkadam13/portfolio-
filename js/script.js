// ===== Simple JavaScript for the portfolio =====

// 1. Mobile menu: show or hide the menu when the button is clicked
var menuBtn = document.getElementById("menu-btn");
var nav = document.getElementById("nav");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// 2. Contact form: check the fields before "sending"
var form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var valid = true;

    // clear old messages
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    document.getElementById("form-status").textContent = "";

    if (name === "") {
      document.getElementById("name-error").textContent = "Please enter your name.";
      valid = false;
    }
    if (email === "" || email.indexOf("@") === -1) {
      document.getElementById("email-error").textContent = "Please enter a valid email.";
      valid = false;
    }
    if (message === "") {
      document.getElementById("message-error").textContent = "Please write a message.";
      valid = false;
    }

    if (valid) {
      // This is a demo: the message is not sent to a server.
      document.getElementById("form-status").textContent = "Thank you! Your message was submitted.";
      form.reset();
    }
  });
}

// 3. Show the current year in the footer
var year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}
