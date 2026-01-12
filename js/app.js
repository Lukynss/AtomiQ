// AtomiQ Interactions

// 1. LIVE NETWORK LOAD SIMULATOR
const loadElement = document.getElementById('live-load');

function updateLoad() {
  // Generate a random number between 85 and 98
  const randomLoad = Math.floor(Math.random() * (98 - 85 + 1) + 5);

  // Update text
  if(loadElement) {
    loadElement.innerText = randomLoad + "%";

    // Change color based on load (Red if high, Orange if mid)
    if(randomLoad > 80) {
      loadElement.style.color = "#FF0000"; // Red
    } else {
      loadElement.style.color = "#037800"; // Orange-Red
    }
  }
}

// Update every 3 seconds
setInterval(updateLoad, 3000);


// 2. SMOOTH SCROLLING FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

console.log("AtomiQ System: Online");
