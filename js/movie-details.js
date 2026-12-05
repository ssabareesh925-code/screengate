
document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("movieDetails");
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("id");

  const movie = movies.find(item => item.id === movieId);

  if (!movie) {
    container.innerHTML = `
      <section class="details-loading">
        <h1>FILM NOT FOUND</h1>
        <p>THE MOVIE YOU ARE LOOKING FOR IS UNAVAILABLE.</p>
        <a href="movies.html" class="gold-button">EXPLORE MOVIES ↗</a>
      </section>
    `;
    return;
  }

  document.title = `${movie.title} | SCREENGATE`;

  container.innerHTML = `
    <section class="details-hero">

      <div class="details-backdrop"
        style="background-image:url('${movie.backdrop}')">
      </div>

      <div class="details-content">

        <img class="details-poster"
          src="${movie.image}"
          alt="${movie.title} poster">

        <div class="details-copy">

          <p class="eyebrow">SCREENGATE PRESENTS · FEATURE FILM</p>

          <h1>${movie.title}</h1>

          <p class="details-tagline">${movie.tagline}</p>

          <div class="details-meta">
            <span class="details-rating">★ ${movie.rating} / 10</span>
            <span>${movie.release}</span>
            <span>${movie.duration}</span>
            <span>${movie.certificate}</span>
            <span>${movie.format}</span>
          </div>

          <p class="details-description">
            ${movie.description}
          </p>

          <div class="details-actions">
            <button class="gold-button" id="bookMovie">
              EXPLORE SHOWTIMES ↗
            </button>

            <button class="outline-button" id="openTrailer">
              ▶ WATCH TRAILER
            </button>
          </div>

        </div>
      </div>
    </section>

    <section class="details-section">
      <p class="eyebrow">BEHIND THE STORY</p>
      <h2>Film <em>Information</em></h2>

      <div class="details-information">

        <div class="information-item">
          <p>DIRECTOR</p>
          <h3>${movie.director}</h3>
        </div>

        <div class="information-item">
          <p>GENRE</p>
          <h3>${movie.genre}</h3>
        </div>

        <div class="information-item">
          <p>LANGUAGE</p>
          <h3>${movie.language}</h3>
        </div>

        <div class="information-item">
          <p>AVAILABLE FORMAT</p>
          <h3>${movie.format}</h3>
        </div>

      </div>
    </section>

    <section class="details-section">
      <p class="eyebrow">THE PEOPLE BEHIND THE PERFORMANCE</p>
      <h2>Featured <em>Cast</em></h2>

      <div class="cast-grid">
        ${movie.cast.map(person => `
          <div class="cast-card">
            <h3>${person}</h3>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="details-booking">
      <div>
        <p class="eyebrow">YOUR CINEMA EXPERIENCE AWAITS</p>
        <h2>Ready for the big screen?</h2>
        <p>Discover available cinemas and choose your preferred showtime.</p>
      </div>

      <button class="gold-button" id="bookingCTA">
        FIND YOUR CINEMA ↗
      </button>
    </section>
  `;

  // Trailer search
  const trailerModal = document.getElementById("trailerModal");
  const trailerLink = document.getElementById("trailerLink");

  trailerLink.href =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(movie.trailerSearch);

  document.getElementById("openTrailer").addEventListener("click", () => {
    trailerModal.classList.add("open");
  });

  document.getElementById("closeTrailer").addEventListener("click", () => {
    trailerModal.classList.remove("open");
  });

  trailerModal.addEventListener("click", event => {
    if (event.target === trailerModal) {
      trailerModal.classList.remove("open");
    }
  });

  // Booking entry point: showtime module will be created next.
  function openShowtimes() {
    window.location.href =
      "showtimes.html?movie=" + encodeURIComponent(movie.id);
  }

  document.getElementById("bookMovie").addEventListener("click", openShowtimes);
  document.getElementById("bookingCTA").addEventListener("click", openShowtimes);

  // Mobile navigation
  const menu = document.getElementById("mobileMenu");
  const nav = document.querySelector(".nav-links");

  menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    menu.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });

});
