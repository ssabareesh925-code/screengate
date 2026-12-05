
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("theatreGrid");
  const citySelect = document.getElementById("citySelect");
  const searchInput = document.getElementById("theatreSearch");
  const count = document.getElementById("theatreCount");

  const params = new URLSearchParams(location.search);
  const requestedCity = params.get("city");

  let selectedCity = theatreCities.includes(requestedCity)
    ? requestedCity
    : "Coimbatore";

  let selectedFormat = "All";
  let searchQuery = "";

  citySelect.value = selectedCity;

  function renderTheatres() {
    const results = theatres.filter(theatre => {
      const matchesCity = theatre.city === selectedCity;
      const matchesFormat =
        selectedFormat === "All" ||
        theatre.formats.includes(selectedFormat);

      const searchable =
        `${theatre.name} ${theatre.area} ${theatre.description}`.toLowerCase();

      return matchesCity &&
        matchesFormat &&
        searchable.includes(searchQuery);
    });

    count.textContent =
      `${String(results.length).padStart(2, "0")} CINEMAS · ${selectedCity.toUpperCase()}`;

    if (!results.length) {
      grid.innerHTML = `
        <div class="empty-theatres">
          <h3>No cinemas found</h3>
          <p>Try another format, search, or city.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = results.map(theatre => `
      <article class="theatre-card">
        <div class="theatre-image">
          <img src="${theatre.image}" alt="${theatre.name}" loading="lazy">
          <span>★ ${theatre.rating}</span>
        </div>
        <div class="theatre-card-body">
          <span class="area">⌖ ${theatre.area.toUpperCase()}</span>
          <h3>${theatre.name}</h3>
          <p>${theatre.description}</p>
          <div class="theatre-meta">
            ${theatre.formats.map(format => `<span>${format}</span>`).join("")}
            <span>${theatre.screens} SCREENS</span>
          </div>
          <div class="theatre-features">
            ${theatre.facilities.join(" · ")}
          </div>
          <div class="theatre-card-bottom">
            <div class="price-from">
              STARTING FROM
              <strong>₹${theatre.priceFrom}</strong>
            </div>
            <a class="theatre-select-btn"
               href="showtimes.html?theatre=${encodeURIComponent(theatre.id)}${params.get("movie") ? `&movie=${encodeURIComponent(params.get("movie"))}` : ""}"
              VIEW SHOWTIMES ↗
            </a>
          </div>
        </div>
      </article>
    `).join("");
  }

  citySelect.addEventListener("change", () => {
    selectedCity = citySelect.value;
    renderTheatres();
  });

  searchInput.addEventListener("input", event => {
    searchQuery = event.target.value.trim().toLowerCase();
    renderTheatres();
  });

  document.querySelectorAll(".format-filters button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".format-filters button")
        .forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      selectedFormat = button.dataset.format;
      renderTheatres();
    });
  });

  const menu = document.getElementById("mobileMenu");
  const nav = document.querySelector(".nav-links");

  if (menu && nav) {
    menu.addEventListener("click", () => {
      nav.classList.toggle("open");
      menu.textContent = nav.classList.contains("open") ? "✕" : "☰";
    });
  }

  renderTheatres();
});
