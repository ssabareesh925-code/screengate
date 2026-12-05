
document.addEventListener("DOMContentLoaded", () => {
  const movieSelect = document.getElementById("movieSelect");
  const theatreSelect = document.getElementById("theatreSelect");
  const dateList = document.getElementById("dateList");
  const grid = document.getElementById("showtimeGrid");
  const selectedCinema = document.getElementById("selectedCinema");
  const showCount = document.getElementById("showCount");

  const params = new URLSearchParams(location.search);

  let selectedMovieId = params.get("movie") || "";
  let selectedTheatreId = params.get("theatre") || "";
  let selectedDate = getLocalDateString(new Date());
  let selectedFormat = "All";

  function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function populateMovies() {
    const availableMovies = (movies || []).filter(
      movie => movie.status !== "upcoming"
    );

    movieSelect.innerHTML = availableMovies.map(movie => `
      <option value="${movie.id}">${movie.title}</option>
    `).join("");

    if (!availableMovies.length) {
      movieSelect.innerHTML = `<option value="">No films available</option>`;
      return;
    }

    if (!availableMovies.some(movie => movie.id === selectedMovieId)) {
      selectedMovieId = availableMovies[0].id;
    }

    movieSelect.value = selectedMovieId;
  }

  function populateTheatres() {
    const availableTheatres = theatres;

    theatreSelect.innerHTML = availableTheatres.map(theatre => `
      <option value="${theatre.id}">
        ${theatre.name} — ${theatre.city}
      </option>
    `).join("");

    if (!availableTheatres.some(t => t.id === selectedTheatreId)) {
      selectedTheatreId = availableTheatres[0]?.id || "";
    }

    theatreSelect.value = selectedTheatreId;
  }

  function renderSelectedCinema() {
    const theatre = getTheatreById(selectedTheatreId);
    const movie = movies.find(item => item.id === selectedMovieId);

    if (!theatre || !movie) {
      selectedCinema.textContent = "Please select a film and cinema.";
      return;
    }

    selectedCinema.innerHTML = `
      <strong>${theatre.name}</strong> · ${theatre.area}, ${theatre.city}
      <br>
      Your film: <strong>${movie.title}</strong>
      <br>
      ${theatre.screens} screens · ${theatre.formats.join(" / ")} ·
      Sample starting price ₹${theatre.priceFrom}
    `;
  }

  function buildDateOptions() {
    dateList.innerHTML = "";

    for (let index = 0; index < 7; index++) {
      const date = new Date();
      date.setDate(date.getDate() + index);

      const dateString = getLocalDateString(date);
      const day = date.toLocaleDateString("en-IN", { weekday: "short" });
      const month = date.toLocaleDateString("en-IN", { month: "short" });
      const dayNumber = date.getDate();

      const button = document.createElement("button");
      button.className =
        `date-option ${dateString === selectedDate ? "active" : ""}`;

      button.innerHTML = `
        <span>${index === 0 ? "TODAY" : day.toUpperCase()}</span>
        <strong>${dayNumber}</strong>
        <small>${month.toUpperCase()}</small>
      `;

      button.addEventListener("click", () => {
        selectedDate = dateString;
        buildDateOptions();
        renderShowtimes();
      });

      dateList.appendChild(button);
    }
  }

  function renderShowtimes() {
    const theatre = getTheatreById(selectedTheatreId);

    if (!theatre) {
      grid.innerHTML = `<div class="no-shows">Cinema information unavailable.</div>`;
      showCount.textContent = "00 SHOWS";
      return;
    }

    const sessions = getDemoShowtimes(theatre, selectedDate).filter(
      session =>
        selectedFormat === "All" || session.format === selectedFormat
    );

    showCount.textContent =
      `${String(sessions.length).padStart(2, "0")} SHOWS`;

    if (!sessions.length) {
      grid.innerHTML = `
        <div class="no-shows">
          <h3>No sample sessions for this format</h3>
          <p>Choose another format to explore the demo schedule.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = sessions.map((session, index) => `
      <article class="showtime-card">
        <div class="showtime-card-top">
          <span class="showtime-format">${session.format}</span>
          <span class="showtime-status">${session.availability}</span>
        </div>
        <h3>${session.time}</h3>
        <p>${session.label} · Sample session ${index + 1}</p>
        <div class="showtime-card-bottom">
          <strong>₹${session.price}</strong>
          <a href="#" class="choose-show"
             data-time="${session.time}"
             data-format="${session.format}"
             data-price="${session.price}">
            SELECT SHOW ↗
          </a>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll(".choose-show").forEach(link => {
      link.addEventListener("click", event => {
        event.preventDefault();

        const details = {
          movie: selectedMovieId,
          theatre: selectedTheatreId,
          date: selectedDate,
          time: link.dataset.time,
          format: link.dataset.format,
          price: link.dataset.price
        };

        sessionStorage.setItem(
          "screengateSelectedShow",
          JSON.stringify(details)
        );

        alert(
          `Show selected!\n\n` +
          `Film: ${movies.find(m => m.id === selectedMovieId)?.title}\n` +
          `Cinema: ${theatre.name}\n` +
          `Date: ${selectedDate}\n` +
          `Time: ${details.time}\n` +
          `Format: ${details.format}\n\n` +
          `Seat selection will be introduced in Phase 04.`
        );
      });
    });
  }

  movieSelect.addEventListener("change", () => {
    selectedMovieId = movieSelect.value;
    renderSelectedCinema();
  });

  theatreSelect.addEventListener("change", () => {
    selectedTheatreId = theatreSelect.value;
    renderSelectedCinema();
    renderShowtimes();
  });

  document.querySelectorAll("#showFormatFilter button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("#showFormatFilter button")
        .forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      selectedFormat = button.dataset.format;
      renderShowtimes();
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

  populateMovies();
  populateTheatres();
  renderSelectedCinema();
  buildDateOptions();
  renderShowtimes();
});
