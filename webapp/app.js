// main app logic
document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  // handle signup
  if (path.endsWith("signup.html")) {
    const form = document.getElementById("signupForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      let users = JSON.parse(localStorage.getItem("users") || "[]");
      const msg = document.getElementById("message");
      
      // validate email
      if (!email.includes("@") || !email.includes(".")) {
        msg.textContent = "Please enter a valid email address";
        msg.className = "message error";
        return;
      }
      
      // validate password length
      if (password.length < 8) {
        msg.textContent = "Password must be at least 8 characters";
        msg.className = "message error";
        return;
      }
      
      // check if user exists
      if (users.find(u => u.email === email)) {
        msg.textContent = "User already exists!";
        msg.className = "message error";
        return;
      }

      // save user
      users.push({ email, password });
      localStorage.setItem("users", JSON.stringify(users));
      msg.textContent = "Account created!";
      msg.className = "message success";
      
      // redirect after a sec
      setTimeout(() => window.location.href = "login.html", 1000);
    });
  }

  // handle login
  if (path.endsWith("login.html")) {
    const form = document.getElementById("loginForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        const msg = document.getElementById("message");
        msg.textContent = "Invalid credentials!";
        msg.className = "message error";
        return;
      }

      localStorage.setItem("loggedIn", email);
      window.location.href = "index.html";
    });
  }

  // dashboard stuff
  if (path.endsWith("index.html") || path.endsWith("/")) {
    const loggedIn = localStorage.getItem("loggedIn");
    if (loggedIn) {
      document.getElementById("auth").style.display = "none";
      document.getElementById("dashboard").classList.add("active");
      document.getElementById("welcome").textContent = "Welcome " + loggedIn;

      // logout handler
      document.getElementById("logout").addEventListener("click", () => {
        localStorage.removeItem("loggedIn");
        window.location.reload();
      });
    }
  }
});
