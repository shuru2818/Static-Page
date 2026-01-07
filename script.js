<<<<<<< HEAD
// Logic of Kitchen Cards
const kitchenData = Array.from({ length: 12 }, (_, index) => {
  let price = "₹190";
  let off = null;

  if (index === 1) {
    price = "₹123";
  }

  if (index === 4) {
    price = "$19";
  }

  if (index === 8) {
    price = "$19";
  }
  if(index === 0 ){off = "50%"}
  if(index === 2 ){off = "20%"}
  if(index === 4 ){off = "50%"}
  if(index === 6 ){off = "20%"}
  if(index === 7 ){off = "50%"}
  if(index === 8 ){off = "50%"}
  if(index === 10 ){off = "20%"}
  return {
    title: "Home made pizza",
    price,
    off,
    rating: "4.7",
    time: "50-79 min",
    image: `pizza${index + 1}.png`
  };
});

const grid = document.querySelector(".kitchen-grid");

if (!grid) {
  console.error("❌ .kitchen-grid not found");
} else {
  const fragment = document.createDocumentFragment();

  kitchenData.forEach(item => {
    const card = document.createElement("article");
    card.className = "kitchen-card";

    const offBadge = item.off
      ? `<span class="off-badge">${item.off}</span>`
      : "";

    card.innerHTML = `
      ${offBadge}
      <div class="card-image">
        <img src="assets/Kitchen/${item.image}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${item.title}</h3>
          <span class="price">${item.price}</span>
        </div>
        <div class="card-footer">
          <span class="rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
          <span class="time">${item.time}</span>
          <span class="add-icon">+</span>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}


//Popular Section Crausal
const data = [
  { title: "Home made pizza", price: "₹190", img: "/assets/Kitchen/pizza1.png", time: "50-79 min", rating: "4.7",  },

  { title: "Tandoori Chicken", price: "₹184", img: "/assets/Kitchen/tandoori.png", time: "15-29 min", rating: "4.3"  , tag: "20%"},

  { title: "Chilli Chicken", price: "₹116", img: "/assets/Kitchen/chilli.png", time: "30-40 min", rating: "4.1", tag: "50%" },

  { title: "Home made pizza", price: "₹190", img: "/assets/Kitchen/pizza1.png", time: "50-79 min", rating: "4.7" },

  { title: "Tandoori Chicken", price: "₹184", img: "/assets/Kitchen/tandoori.png", time: "50-79 min", rating: "4.3", tag: "20%" },

  { title: "Chilli Chicken", price: "₹116", img: "/assets/Kitchen/chilli.png", time: "50-79 min", rating: "4.1",tag:"20%" }
];


const track = document.querySelector(".track");
const cardWidth = 344; // card + gap
let index = 0;

/* Render Cards */
track.innerHTML = data.map((item, index) => `
  <div class="pcard">
    <div class="pcard-img">
      ${item.tag ? `<span class="corner-tag">${item.tag}</span>` : ""}
      <img src="${item.img}" alt="${item.title}">
    </div>

    <div class="pcard-body">
      <div class="self">
        <span class="pcard-title">${item.title}</span>
        <span class="price">${item.price}</span>
      </div>

      <div class="meta">
        <span class="ratings">
          <i class="fa-solid fa-star"></i>${item.rating}
        </span>
        <span class="times">${item.time}</span>

        ${
          index === 0
            ? `<div class="qty-box meta2">
            <div class="minus"><button class="qty-btn">−</button></div>
            <div class="counter rate"><span class="qty-valu">1</span></div>
            <div><button class="qty-btn">+</button></div>
                
               </div>`
            : `<span class="add-icons">+</span>`
        }

      </div>
    </div>
  </div>
`).join("");


/* Controls */
document.querySelector(".right").onclick = () => {
  if (index < data.length - 3) index++;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
};

document.querySelector(".left").onclick = () => {
  if (index > 0) index--;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
};

// Video section

// Get play button element

const playBtn = document.getElementById("playBtn");
const videoWrapper = document.getElementById("videoWrapper");
const thumbImg = document.querySelector(".video-thumb");
const videoPlayer = document.getElementById("videoPlayer");

// Click to play video
playBtn.addEventListener("click", playVideo);

// Keyboard support (Enter / Space)
playBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    playVideo();
  }
});

function playVideo() {
  if (videoWrapper.classList.contains("playing")) {
    // If video is playing, pause it and show thumbnail
    videoPlayer.pause();
    videoPlayer.style.display = "none";
    thumbImg.style.display = "block";
    playBtn.style.display = "block";
    videoWrapper.classList.remove("playing");
  } else {
    // If not playing, hide thumbnail and show video
    videoWrapper.classList.add("playing");

    // Hide thumbnail and button
    thumbImg.style.display = "none";
    playBtn.style.display = "none";

    // Show and play video
    videoPlayer.style.display = "block";
    videoPlayer.play();
  }
}

// Preload thumbnail image (smooth loading)
if (thumbImg) {
  if (thumbImg.complete) {
    thumbImg.classList.add("loaded");
  } else {
    thumbImg.addEventListener("load", () => {
      thumbImg.classList.add("loaded");
    });
  }
}

// Modal functionality
const modal = document.getElementById("modal");
const requestBtn = document.querySelector(".request-btn");
const closeBtn = document.querySelector(".close");
const placeOrderBtn = document.querySelector(".place-order-btn");

let scrollPosition = 0;

// OPEN MODAL
requestBtn.addEventListener("click", () => {
  scrollPosition = window.pageYOffset;   // 👈 save scroll position

  document.body.style.top = `-${scrollPosition}px`;
  document.body.classList.add("modal-open");

  modal.style.display = "block";
});

// CLOSE MODAL FUNCTION
function closeModal() {
  modal.style.display = "none";
  document.body.classList.remove("modal-open");

  document.body.style.top = "";
  window.scrollTo(0, scrollPosition);    // 👈 restore exact position
}

// CLOSE BUTTON
closeBtn.addEventListener("click", closeModal);

// PLACE ORDER
placeOrderBtn.addEventListener("click", () => {
  alert("Order placed successfully!");
  closeModal();
});

// CLICK OUTSIDE
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});





=======
// Logic of Kitchen Cards
const kitchenData = Array.from({ length: 12 }, (_, index) => {
  let price = "₹190";
  let off = null;

  if (index === 1) {
    price = "₹123";
  }

  if (index === 4) {
    price = "$19";
  }

  if (index === 8) {
    price = "$19";
  }
  if(index === 0 ){off = "50%"}
  if(index === 2 ){off = "20%"}
  if(index === 4 ){off = "50%"}
  if(index === 6 ){off = "20%"}
  if(index === 7 ){off = "50%"}
  if(index === 8 ){off = "50%"}
  if(index === 10 ){off = "20%"}
  return {
    title: "Home made pizza",
    price,
    off,
    rating: "4.7",
    time: "50-79 min",
    image: `pizza${index + 1}.png`
  };
});

const grid = document.querySelector(".kitchen-grid");

if (!grid) {
  console.error("❌ .kitchen-grid not found");
} else {
  const fragment = document.createDocumentFragment();

  kitchenData.forEach(item => {
    const card = document.createElement("article");
    card.className = "kitchen-card";

    const offBadge = item.off
      ? `<span class="off-badge">${item.off}</span>`
      : "";

    card.innerHTML = `
      ${offBadge}
      <div class="card-image">
        <img src="assets/Kitchen/${item.image}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="card-content">
        <div class="card-header">
          <h3>${item.title}</h3>
          <span class="price">${item.price}</span>
        </div>
        <div class="card-footer">
          <span class="rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
          <span class="time">${item.time}</span>
          <span class="add-icon">+</span>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}


//Popular Section Crausal
const data = [
  { title: "Home made pizza", price: "₹190", img: "/assets/Kitchen/pizza1.png", time: "50-79 min", rating: "4.7",  },

  { title: "Tandoori Chicken", price: "₹184", img: "/assets/Kitchen/tandoori.png", time: "15-29 min", rating: "4.3"  , tag: "20%"},

  { title: "Chilli Chicken", price: "₹116", img: "/assets/Kitchen/chilli.png", time: "30-40 min", rating: "4.1", tag: "50%" },

  { title: "Home made pizza", price: "₹190", img: "/assets/Kitchen/pizza1.png", time: "50-79 min", rating: "4.7" },

  { title: "Tandoori Chicken", price: "₹184", img: "/assets/Kitchen/tandoori.png", time: "50-79 min", rating: "4.3", tag: "20%" },

  { title: "Chilli Chicken", price: "₹116", img: "/assets/Kitchen/chilli.png", time: "50-79 min", rating: "4.1",tag:"20%" }
];


const track = document.querySelector(".track");
const cardWidth = 344; // card + gap
let index = 0;

/* Render Cards */
track.innerHTML = data.map((item, index) => `
  <div class="pcard">
    <div class="pcard-img">
      ${item.tag ? `<span class="corner-tag">${item.tag}</span>` : ""}
      <img src="${item.img}" alt="${item.title}">
    </div>

    <div class="pcard-body">
      <div class="self">
        <span class="pcard-title">${item.title}</span>
        <span class="price">${item.price}</span>
      </div>

      <div class="meta">
        <span class="ratings">
          <i class="fa-solid fa-star"></i>${item.rating}
        </span>
        <span class="times">${item.time}</span>

        ${
          index === 0
            ? `<div class="qty-box meta2">
            <div class="minus"><button class="qty-btn">−</button></div>
            <div class="counter rate"><span class="qty-valu">1</span></div>
            <div><button class="qty-btn">+</button></div>
                
               </div>`
            : `<span class="add-icons">+</span>`
        }

      </div>
    </div>
  </div>
`).join("");


/* Controls */
document.querySelector(".right").onclick = () => {
  if (index < data.length - 3) index++;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
};

document.querySelector(".left").onclick = () => {
  if (index > 0) index--;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
};

// Video section

// Get play button element

const playBtn = document.getElementById("playBtn");
const videoWrapper = document.getElementById("videoWrapper");
const thumbImg = document.querySelector(".video-thumb");
const videoPlayer = document.getElementById("videoPlayer");

// Click to play video
playBtn.addEventListener("click", playVideo);

// Keyboard support (Enter / Space)
playBtn.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    playVideo();
  }
});

function playVideo() {
  if (videoWrapper.classList.contains("playing")) {
    // If video is playing, pause it and show thumbnail
    videoPlayer.pause();
    videoPlayer.style.display = "none";
    thumbImg.style.display = "block";
    playBtn.style.display = "block";
    videoWrapper.classList.remove("playing");
  } else {
    // If not playing, hide thumbnail and show video
    videoWrapper.classList.add("playing");

    // Hide thumbnail and button
    thumbImg.style.display = "none";
    playBtn.style.display = "none";

    // Show and play video
    videoPlayer.style.display = "block";
    videoPlayer.play();
  }
}

// Preload thumbnail image (smooth loading)
if (thumbImg) {
  if (thumbImg.complete) {
    thumbImg.classList.add("loaded");
  } else {
    thumbImg.addEventListener("load", () => {
      thumbImg.classList.add("loaded");
    });
  }
}

// Modal functionality
const modal = document.getElementById("modal");
const requestBtn = document.querySelector(".request-btn");
const closeBtn = document.querySelector(".close");
const placeOrderBtn = document.querySelector(".place-order-btn");

let scrollPosition = 0;

// OPEN MODAL
requestBtn.addEventListener("click", () => {
  scrollPosition = window.pageYOffset;   // 👈 save scroll position

  document.body.style.top = `-${scrollPosition}px`;
  document.body.classList.add("modal-open");

  modal.style.display = "block";
});

// CLOSE MODAL FUNCTION
function closeModal() {
  modal.style.display = "none";
  document.body.classList.remove("modal-open");

  document.body.style.top = "";
  window.scrollTo(0, scrollPosition);    // 👈 restore exact position
}

// CLOSE BUTTON
closeBtn.addEventListener("click", closeModal);

// PLACE ORDER
placeOrderBtn.addEventListener("click", () => {
  alert("Order placed successfully!");
  closeModal();
});

// CLICK OUTSIDE
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});





>>>>>>> 7915254 (Initial commit)
