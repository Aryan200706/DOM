// Greeting functionality
const greetBtn = document.getElementById("greetBtn");
const greeting = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  greeting.textContent = name ? `Hello, ${name}` : "Hello";
});

// Box color change functionality
const boxes = document.querySelectorAll(".box");
boxes.forEach(box => {
  box.addEventListener("click", () => {
    const color = box.textContent.toLowerCase();
    box.style.backgroundColor = color;
    box.style.color = "white";
  });
});
