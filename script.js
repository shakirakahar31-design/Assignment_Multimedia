function toggleVideoDetails() {
    var x = document.getElementById("videoDetails");
    if (x.style.display === "none") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }
}
const toggleBtn = document.getElementById("toggleAnalysis");
const analysisContent = document.getElementById("analysisContent");

toggleBtn.addEventListener("click", () => {
  if (analysisContent.style.display === "none") {
    analysisContent.style.display = "block";
    toggleBtn.textContent = "Hide Analysis";
  } else {
    analysisContent.style.display = "none";
    toggleBtn.textContent = "Show Analysis";
  }
});
