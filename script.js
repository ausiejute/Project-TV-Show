const episodesContainer = document.getElementById("episodes-container");

function makePageForEpisodes(episodes) {
  episodesContainer.textContent = `Got ${episodes.length} episode(s)`;
}

function EpisodeCard(episode) {
  const template = document.querySelector("#episode-card");
  const card = template.content.cloneNode(true);

  const nameElement = card.querySelector(".name");
  nameElement.textContent = episode.name;

  const episodeCodeElement = card.querySelector(".episode-code");
  const season = String(episode.season).padStart(2, "0");
  const number = String(episode.number).padStart(2, "0");
  const episodeCode = `S${season}E${number}`;
  episodeCodeElement.textContent = episodeCode;

  const episodeImage = card.querySelector(".image");
  episodeImage.src = episode.image.medium;

  const summaryElement = card.querySelector(".summary");
  summaryElement.innerHTML = episode.summary;

  episodesContainer.appendChild(card);
}

function setup() {
  const episodes = getAllEpisodes();
  makePageForEpisodes(episodes);
  episodes.forEach(EpisodeCard);
}

window.onload = setup;
