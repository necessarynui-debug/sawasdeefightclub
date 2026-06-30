const camps = [
  {
    name: "Bangkok Fight Lab",
    region: "Central",
    city: "Bangkok",
    level: "Intermediate",
    stay: "Nearby hotels",
    price: "THB 4,800 / week",
    description: "High-volume pad work, clinch classes, and easy BTS access for trainees who want city energy after training.",
    tags: ["English coaches", "Clinch focus", "City access"],
    photo: "linear-gradient(135deg, rgba(201,52,45,.86), rgba(18,32,42,.72))"
  },
  {
    name: "Lanna Nak Muay Camp",
    region: "North",
    city: "Chiang Mai",
    level: "Beginner",
    stay: "Long stay",
    price: "THB 3,900 / week",
    description: "Relaxed mountain-city training with beginner onboarding, technique sessions, and monthly-stay support.",
    tags: ["Beginner intro", "Long stay", "Mountain life"],
    photo: "linear-gradient(135deg, rgba(14,111,114,.88), rgba(216,164,61,.62))"
  },
  {
    name: "Phuket Ring House",
    region: "South",
    city: "Phuket",
    level: "Fight Team",
    stay: "On-site rooms",
    price: "THB 7,200 / week",
    description: "Island camp with two-a-day classes, strength area, fight team sparring, and simple rooms beside the gym.",
    tags: ["On-site rooms", "Fight prep", "Beach recovery"],
    photo: "linear-gradient(135deg, rgba(20,111,116,.82), rgba(201,52,45,.66))"
  },
  {
    name: "Isan Stadium Gym",
    region: "Northeast",
    city: "Khon Kaen",
    level: "Intermediate",
    stay: "Long stay",
    price: "THB 3,400 / week",
    description: "Traditional training culture, local stadium connections, and a quieter route for serious repeat visitors.",
    tags: ["Traditional style", "Local fights", "Value stay"],
    photo: "linear-gradient(135deg, rgba(148,31,27,.88), rgba(216,164,61,.7))"
  },
  {
    name: "Pattaya Striking Club",
    region: "East",
    city: "Chonburi",
    level: "Beginner",
    stay: "Nearby hotels",
    price: "THB 4,200 / week",
    description: "Accessible beach-city gym with structured fundamentals, private lessons, and plenty of accommodation nearby.",
    tags: ["Private lessons", "Beach city", "Flexible schedule"],
    photo: "linear-gradient(135deg, rgba(216,164,61,.78), rgba(14,111,114,.78))"
  },
  {
    name: "Krabi Jungle Muay Thai",
    region: "South",
    city: "Krabi",
    level: "Beginner",
    stay: "On-site rooms",
    price: "THB 5,600 / week",
    description: "Nature-forward training base for beginners and fitness travellers, with morning runs and recovery-friendly scenery.",
    tags: ["Fitness camp", "On-site rooms", "Nature base"],
    photo: "linear-gradient(135deg, rgba(28,92,70,.82), rgba(201,52,45,.58))"
  }
];

const state = {
  region: "All",
  level: "All",
  stay: "All",
  search: ""
};

const campGrid = document.querySelector("#campGrid");
const resultCount = document.querySelector("#resultCount");
const searchInput = document.querySelector("#searchInput");
const levelFilter = document.querySelector("#levelFilter");
const stayFilter = document.querySelector("#stayFilter");
const resetButton = document.querySelector("#resetButton");
const regionTiles = [...document.querySelectorAll(".region-tile")];

function campMatches(camp) {
  const text = `${camp.name} ${camp.region} ${camp.city} ${camp.level} ${camp.stay} ${camp.description} ${camp.tags.join(" ")}`.toLowerCase();
  return (
    (state.region === "All" || camp.region === state.region) &&
    (state.level === "All" || camp.level === state.level) &&
    (state.stay === "All" || camp.stay === state.stay) &&
    (!state.search || text.includes(state.search.toLowerCase()))
  );
}

function renderCamps() {
  const matches = camps.filter(campMatches);
  resultCount.textContent = matches.length;

  if (!matches.length) {
    campGrid.innerHTML = '<div class="empty-state">No camps match these filters yet. Try another region, level, or stay style.</div>';
    return;
  }

  campGrid.innerHTML = matches.map((camp) => `
    <article class="camp-card">
      <div class="camp-photo" style="--photo: ${camp.photo};"></div>
      <div class="camp-body">
        <div class="camp-meta">
          <span>${camp.region}</span>
          <span>${camp.city}</span>
          <span>${camp.level}</span>
        </div>
        <h3>${camp.name}</h3>
        <p>${camp.description}</p>
        <div class="camp-tags">
          ${camp.tags.map(tag => `<span>${tag}</span>`).join("")}
        </div>
        <div class="camp-bottom">
          <span class="price">From <strong>${camp.price}</strong></span>
          <a class="details-link" href="#planner" aria-label="View planning details for ${camp.name}">Plan details</a>
        </div>
      </div>
    </article>
  `).join("");
}

regionTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    state.region = tile.dataset.region;
    regionTiles.forEach(item => item.classList.toggle("active", item === tile));
    renderCamps();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value.trim();
  renderCamps();
});

levelFilter.addEventListener("change", (event) => {
  state.level = event.target.value;
  renderCamps();
});

stayFilter.addEventListener("change", (event) => {
  state.stay = event.target.value;
  renderCamps();
});

resetButton.addEventListener("click", () => {
  state.region = "All";
  state.level = "All";
  state.stay = "All";
  state.search = "";
  searchInput.value = "";
  levelFilter.value = "All";
  stayFilter.value = "All";
  regionTiles.forEach(item => item.classList.toggle("active", item.dataset.region === "All"));
  renderCamps();
});

renderCamps();
