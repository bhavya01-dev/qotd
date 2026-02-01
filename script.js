const today = new Date();
  const formattedDate = today.toLocaleDateString(); // auto based on user locale
  document.getElementById("currentdate").innerText = formattedDate;


// Mock code runner (simulates output)
document.getElementById('run-btn').addEventListener('click', function() {
    const code = document.getElementById('code-input').value;
    const output = document.getElementById('output');
    if (code.includes('two_sum')) {
        output.innerHTML = '<p>Success! Indices: [0, 1]</p>';
    } else {
        output.innerHTML = '<p>Error: Invalid code. Try again.</p>';
    }
});

const runBtn = document.getElementById("run-btn");
const output = document.getElementById("output");

runBtn.addEventListener("click", () => {
  // Running state
  output.className = "output-area running";
  output.innerHTML = "<p>⏳ Running your code...</p>";

  // Simulate execution
  setTimeout(() => {
    const success = Math.random() > 0.3;

    if (success) {
      output.className = "output-area success";
      output.innerHTML = "<p>✅ All test cases passed!</p>";
    } else {
      output.className = "output-area error";
      output.innerHTML = "<p>❌ 2/5 test cases failed. Try again.</p>";
    }
  }, 1200);
});



// Submit button (mock alert)
document.getElementById('submit-btn').addEventListener('click', function() {
    alert('Code submitted! Check your stats for updates.');
});
// Toggle hint
// function toggleHint() {
//     const hint = document.getElementById('hint-content');
//     hint.style.display = hint.style.display === 'block' ? 'none' : 'block';
// }

function toggleHint() {
  const hint = document.getElementById("hint-content");
  const icon = document.querySelector(".hint-toggle i");

  if (hint.style.display === "block") {
    hint.style.display = "none";
    icon.style.transform = "rotate(0deg)";
  } else {
    hint.style.display = "block";
    icon.style.transform = "rotate(180deg)";
  }
}
