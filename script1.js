// IMAGE CAROUSEL
let imgIndex = 1;

function nextImg() {
  imgIndex++;
  document.getElementById("carouselImg").src =
    `https://picsum.photos/600/350?random=${imgIndex}`;
}

function prevImg() {
  imgIndex--;
  if (imgIndex < 1) imgIndex = 1;
  document.getElementById("carouselImg").src =
    `https://picsum.photos/600/350?random=${imgIndex}`;
}

// API FETCH (JOKE API)
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").innerText =
        `${data.setup} 😂 ${data.punchline}`;
    })
    .catch(() => {
      document.getElementById("joke").innerText =
        "⚠ Failed to load joke";
    });
}
