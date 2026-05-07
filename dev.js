async function askAI() {

  let input = document.getElementById("userInput").value.toLowerCase();

  // ✅ CORRECT ID
  let output = document.getElementById("output");

  output.innerText = "Thinking...";

  // 🧠 LOCAL ANSWERS
  const qa = [

    { k: "html", a: "HTML is used to structure web pages." },
    { k: "hello world", a: "Use: <h1>Hello World</h1>" },
    { k: "display hello world", a: "Use: <h1>Hello World</h1>" },

    { k: "css", a: "CSS styles websites using colors, layout, and fonts." },
    { k: "flexbox", a: "Flexbox helps align items easily." },

    { k: "javascript", a: "JavaScript adds interactivity to websites." },
    { k: "function", a: "A function is reusable code." },

    { k: "python", a: "Python is used for AI and web development." },
    { k: "print", a: "print() displays output in Python." },

    { k: "syntax error", a: "Syntax errors happen when code rules are broken." }

  ];

  // ✅ CHECK LOCAL ANSWERS FIRST
  for (let item of qa) {

    if (input.includes(item.k)) {

      output.innerText = item.a;
      return;

    }

  }

  // 🤖 LM STUDIO
  try {

    let response = await fetch("http://127.0.0.1:1234/v1/chat/completions", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        model: "tinyllama-1.1b-chat-v1.0",

        messages: [

          {
            role: "system",
            content: "You are a helpful programming assistant."
          },

          {
            role: "user",
            content: input
          }

        ],

        temperature: 0.7,
        max_tokens: 200

      })

    });

    if (!response.ok) {
  throw new Error("Server error: " + response.status);
}

let data = await response.json();

    console.log(data);

    if (
      data.choices &&
      data.choices.length > 0
    ) {

      output.innerText =
        data.choices[0].message.content;

    } else {

      output.innerText =
        "No response from LM Studio.";

    }

  } catch (error) {
  console.log(error);
  output.innerText = error.message;
}

}
    





window.onload = function () {

  // ================= SLIDER =================
  const images = [
   "7.jpg"
  ];

  let index = 0;
  const slide = document.querySelector(".slide");

  if (slide) {
    function changeBackground() {
      slide.style.opacity = 0;

      setTimeout(() => {
        slide.style.backgroundImage = `url('${images[index]}')`;
        slide.style.opacity = 1;

        index++;
        if (index >= images.length) index = 0;
      }, 500);
    }

    slide.style.backgroundImage = `url('${images[0]}')`;
    setInterval(changeBackground, 2000);
  }

  // ================= THEME =================
  const toggle = document.getElementById("themeToggle");

  let savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    if (toggle) toggle.innerText = "☀️";
  }

  if (toggle) {
    toggle.onclick = function () {
      document.body.classList.toggle("light-mode");

      if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
        toggle.innerText = "☀️";
      } else {
        localStorage.setItem("theme", "dark");
        toggle.innerText = "🌙";
      }
    };
  }
};

   



// SIGNUP FUNCTION
function signup() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let exists = users.find(u => u.email === email);

  if (exists) {
    msg.textContent = "User already exists!";
    msg.style.color = "red";
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  msg.textContent = "Account created!";
  msg.style.color = "green";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
}


function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  let msg = document.getElementById("msg");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Login successful!");

    window.location.href = "./home.html";
  } else {
    msg.textContent = "Invalid login details!";
    msg.style.color = "red";
  }
}


// LOGOUT FUNCTION
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}




