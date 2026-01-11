const correctAnswer = "q6o4"; // "its all of de above"
let selectedAnswer = null;

function validateAnswer(value) {
    console.log("Selected:", value);
    selectedAnswer = value;
    
    // Enable submit button if something is selected
    document.getElementById("submitBtn").disabled = !value;
}

function submitAnswer() {
    if (selectedAnswer === correctAnswer) {
        alert("✓ YIIIIIISSSSSSSSS!");
    } else {
        alert("✗ not sure do");
    }
    // Show next button after submission
    document.getElementById("nextBtn").style.display = "inline-block";
}

function goToNext() {
    window.location.href = "passed.html";
}