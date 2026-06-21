// Resume Download
function downloadResume() {
  const a = document.createElement("a");
  a.href = "resume.pdf";
  a.download = "Vasumathi_A_Resume.pdf";
  a.click();
}

// Dark / Light Mode
function toggleMode() {
  document.body.classList.toggle("light");
}