// Select the button and the paragraph
const button = document.getElementById("showBtn");
const output = document.getElementById("output");

// Add click event
button.addEventListener("click", () => {
  output.textContent = "This text is from external JavaScript!";
});
