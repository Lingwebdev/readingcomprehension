const sentenceColors = [
  "#1769aa", "#b45309", "#087f5b", "#7c3aed", "#c0265a",
  "#0f766e", "#9a3412", "#4338ca", "#a21caf", "#4d7c0f"
];

async function loadData() {
  const response = await fetch("data.json");
  if (!response.ok) throw new Error("Could not load data.json");
  return response.json();
}

function renderSentences(data) {
  const container = document.getElementById("sentences");
  data.sentences.forEach((sentence, index) => {
    const color = sentenceColors[index % sentenceColors.length];
    const row = document.createElement("div");
    row.className = "sentence-row";
    row.style.setProperty("--sentence-color", color);

    const english = document.createElement("div");
    english.className = "english";
    english.textContent = sentence.english;

    const chinese = document.createElement("div");
    chinese.className = "chinese sentence-translation";
    chinese.textContent = sentence.chinese;

    row.append(english, chinese);
    container.appendChild(row);
  });

  const toggle = document.getElementById("translation-toggle");
  let translationsVisible = true;
  toggle.addEventListener("click", () => {
    translationsVisible = !translationsVisible;
    container.querySelectorAll(".sentence-translation").forEach(el => {
      el.hidden = !translationsVisible;
    });
    toggle.textContent = translationsVisible ? "Hide Chinese translations" : "Show Chinese translations";
    toggle.setAttribute("aria-expanded", String(translationsVisible));
  });
}

function renderVocabulary(data) {
  const container = document.getElementById("vocabulary");
  Object.entries(data.vocabulary_by_part_of_speech).forEach(([part, words]) => {
    const group = document.createElement("section");
    group.className = "vocab-group";
    const heading = document.createElement("div");
    heading.className = "vocab-heading";
    const title = document.createElement("h3");
    title.textContent = `${part} (${words.length})`;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "Show meanings";
    toggle.setAttribute("aria-expanded", "false");
    heading.append(title, toggle);
    group.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "vocab-grid";
    words.forEach(item => {
      const row = document.createElement("div");
      row.className = "vocab-row";

      const word = document.createElement("div");
      word.className = "word";
      word.textContent = item.word;

      const meaningArea = document.createElement("div");
      meaningArea.className = "meaning-area";
      const meaning = document.createElement("span");
      meaning.className = "meaning";
      meaning.hidden = true;
      meaning.textContent = item.chinese;
      meaningArea.appendChild(meaning);
      row.append(word, meaningArea);
      grid.appendChild(row);
    });
    toggle.addEventListener("click", () => {
      const show = toggle.getAttribute("aria-expanded") !== "true";
      grid.querySelectorAll(".meaning").forEach(el => { el.hidden = !show; });
      toggle.textContent = show ? "Hide meanings" : "Show meanings";
      toggle.setAttribute("aria-expanded", String(show));
    });
    group.appendChild(grid);
    container.appendChild(group);
  });
}

loadData().then(data => {
  document.getElementById("page-title").textContent = data.title || "Reading Comprehension";
  renderSentences(data);
  renderVocabulary(data);
}).catch(error => {
  document.getElementById("sentences").textContent =
    "Unable to load the data file. Please run this website through a local web server.";
  console.error(error);
});
