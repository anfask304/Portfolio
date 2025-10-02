document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("status").innerText =
    "✅ Thanks for your message, " + name + "!";
  this.reset();
});
