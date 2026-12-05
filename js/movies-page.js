
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("catalogueGrid");
  const search = document.getElementById("catalogueSearch");
  const count = document.getElementById("resultCount");

  let genre = "All";
  let query = "";

  function render() {
    const results = movies.filter(movie => {
      const matchesGenre = genre === "All" || movie.genre === genre;

      const searchable = [
        movie.title,
        movie.genre,
        movie.director,
        movie.language
      ].join(" ").toLowerCase();

      return matchesGenre && searchable.includes(query);
    });

    count.textContent = `${String(results.length).padStart(2,"0")} FILMS`;

    if (!results.length) {
      grid.innerHTML = `<div class="empty-state"><h3>No films found</h3><p>Try another search.</p></div>`;
      return;
    }

    grid.innerHTML = results.map(movie => `
      <article class="catalogue-card">
        <a href="movie-details.html?id=${encodeURIComponent(movie.id)}">
          <div class="catalogue-poster">
            <img src="${movie.image}" alt="${movie.title}" loading="lazy">
            <span>★ ${movie.rating} · ${movie.format}</span>
          </div>
          <div class="catalogue-card-info">
            <h3>${movie.title}</h3>
            <p>${movie.genre} · ${movie.duration} · ${movie.release}</p>
            <a href="movie-details.html?id=${encodeURIComponent(movie.id)}">EXPLORE FILM ↗</a>
          </div>
        </a>
      </article>
    `).join("");
  }

  document.querySelectorAll(".catalogue-filters .filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".catalogue-filters .filter")
        .forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      genre = button.dataset.genre;
      render();
    });
  });

  search.addEventListener("input", event => {
    query = event.target.value.trim().toLowerCase();
    render();
  });

  const params = new URLSearchParams(location.search);
  if (params.get("category") === "upcoming") {
    grid.innerHTML = upcomingMovies.map(movie => `
      <article class="catalogue-card">
        <div class="catalogue-poster">
          <img src="${movie.image}" alt="${movie.title}">
          <span>${movie.release}</span>
        </div>
        <div class="catalogue-card-info">
          <h3>${movie.title}</h3>
          <p>${movie.genre} · Coming soon</p>
        </div>
      </article>
    `).join("");

    count.textContent = `${String(upcomingMovies.length).padStart(2,"0")} FILMS`;
  } else {
    render();
  }

  const menu = document.getElementById("mobileMenu");
  const nav = document.querySelector(".nav-links");

  menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    menu.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });
});
