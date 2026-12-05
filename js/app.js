
document.addEventListener("DOMContentLoaded", () => {

  const movieGrid = document.getElementById("movieGrid");
  const comingGrid = document.getElementById("comingGrid");
  const movieCount = document.getElementById("movieCount");

  let activeGenre = "All";
  let searchQuery = "";

  // MOVIE CARDS
  function renderMovies() {
    const filtered = movies.filter(movie => {
      const matchesGenre =
        activeGenre === "All" || movie.genre === activeGenre;

      const matchesSearch =
        movie.title.toLowerCase().includes(searchQuery) ||
        movie.genre.toLowerCase().includes(searchQuery);

      return matchesGenre && matchesSearch;
    });

    movieCount.textContent =
      `${String(filtered.length).padStart(2, "0")} FILMS`;

    if (!filtered.length) {
      movieGrid.innerHTML = `
        <div class="empty-state">
          <h3>No movies found</h3>
          <p>Try another title or genre.</p>
        </div>
      `;
      return;
    }

    movieGrid.innerHTML = filtered.map((movie, index) => `
      <article class="movie-card" style="animation-delay:${index * 0.08}s">

        <a href="movie-details.html?id=${encodeURIComponent(movie.id)}"
           aria-label="View ${movie.title} details">

          <div class="movie-poster">
            <img
              src="${movie.image}"
              alt="${movie.title} cinematic artwork"
              loading="lazy"
            >

            <div class="poster-overlay"></div>

            <span class="movie-format">${movie.format}</span>
            <span class="movie-rating">★ ${movie.rating}</span>

            <div class="movie-poster-info">
              <p>${movie.genre.toUpperCase()}</p>
              <h3>${movie.title}</h3>
            </div>
          </div>

          <div class="movie-info">
            <h3>${movie.title}</h3>
            <p>${movie.language} · ${movie.duration} · ${movie.certificate}</p>

            <div class="movie-info-bottom">
              <span>★ ${movie.rating}</span>
              <span>EXPLORE FILM ↗</span>
            </div>
          </div>
        </a>
      </article>
    `).join("");
  }

  // COMING SOON
  function renderUpcoming() {
    comingGrid.innerHTML = upcomingMovies.map(movie => `
      <article class="coming-card">
        <img src="${movie.image}" alt="${movie.title}" loading="lazy">

        <div class="coming-card-info">
          <p>${movie.release} · ${movie.genre.toUpperCase()}</p>
          <h3>${movie.title}</h3>
        </div>
      </article>
    `).join("");
  }

  // GENRE FILTERS
  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      activeGenre = button.dataset.genre;
      renderMovies();
    });
  });

  // SEARCH OVERLAY
  const searchOverlay = document.getElementById("searchOverlay");
  const searchTrigger = document.getElementById("searchTrigger");
  const searchClose = document.getElementById("searchClose");
  const movieSearch = document.getElementById("movieSearch");

  function openSearch() {
    searchOverlay.classList.add("open");
    setTimeout(() => movieSearch.focus(), 100);
  }

  function closeSearch() {
    searchOverlay.classList.remove("open");
  }

  searchTrigger.addEventListener("click", openSearch);
  searchClose.addEventListener("click", closeSearch);

  searchOverlay.addEventListener("click", event => {
    if (event.target === searchOverlay) closeSearch();
  });

  movieSearch.addEventListener("input", event => {
    searchQuery = event.target.value.trim().toLowerCase();
    activeGenre = "All";

    document.querySelectorAll(".filter").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.genre === "All"
      );
    });

    renderMovies();
  });

  movieSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      closeSearch();
      document.getElementById("movies").scrollIntoView({
        behavior: "smooth"
      });
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeSearch();
  });

  // MOBILE NAVIGATION
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.getElementById("navLinks");

  mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    mobileMenu.textContent =
      navLinks.classList.contains("open") ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileMenu.textContent = "☰";
    });
  });

  // REVEAL ANIMATIONS
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".section-heading, .cinema-feature-content, .brand-statement")
    .forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });

  // INITIALIZE
  renderMovies();
  renderUpcoming();

});
