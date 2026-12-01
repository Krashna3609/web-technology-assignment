// theme toggle saved in localStorage
const modeBtn = document.getElementById("modeBtn");
if (localStorage.getItem("geoTheme") === "light") {
  document.body.classList.add("light-mode");
}
if (modeBtn) {
  modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const light = document.body.classList.contains("light-mode");
    localStorage.setItem("geoTheme", light ? "light" : "dark");
  });
}

// load geography.xml on home page
const xmlOut = document.getElementById("xmlOutput");
const xmlNote = document.getElementById("xmlNote");
if (xmlOut && xmlNote) {
  fetch("geography.xml")
    .then((r) => r.text())
    .then((text) => {
      const xml = new DOMParser().parseFromString(text, "application/xml");
      if (xml.querySelector("parsererror")) {
        xmlNote.textContent = "Invalid XML format.";
        return;
      }

      xmlNote.textContent = "Loaded from geography.xml";
      const entries = xml.querySelectorAll("place");
      let rows = "";

      for (const p of entries) {
        const cont = p.querySelector("continent")?.textContent || "";
        const ctry = p.querySelector("country")?.textContent || "";
        const cap = p.querySelector("capital")?.textContent || "";
        const fact = p.querySelector("fact")?.textContent || "";
        rows += `<tr><td>${cont}</td><td>${ctry}</td><td>${cap}</td><td>${fact}</td></tr>`;
      }

      xmlOut.innerHTML = `
        <table>
          <thead>
            <tr><th>Continent</th><th>Country</th><th>Capital</th><th>Fact</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    })
    .catch(() => {
      xmlNote.textContent = "Open with Live Server to load geography.xml.";
    });
}

// continents filter table
const contRows = document.getElementById("continentRows");
const contFilter = document.getElementById("continentFilter");
if (contRows && contFilter) {
  const continentsData = [
    { name: "Asia", countries: "48", feature: "Largest continent and highest elevation points" },
    { name: "Africa", countries: "54", feature: "Sahara Desert and Nile River system" },
    { name: "Europe", countries: "44", feature: "Peninsular coastline and Alpine mountain belt" },
    { name: "North America", countries: "23", feature: "Great Lakes and Rocky Mountains" },
    { name: "South America", countries: "12", feature: "Amazon basin and Andes range" },
    { name: "Australia/Oceania", countries: "14", feature: "Great Barrier Reef and island nations" },
    { name: "Antarctica", countries: "0 (research stations)", feature: "Coldest, driest, and most wind-swept continent" }
  ];

  function renderContinents(filterVal) {
    const list = filterVal === "all"
      ? continentsData
      : continentsData.filter((item) => item.name === filterVal);

    contRows.innerHTML = list
      .map((item) => `<tr><td>${item.name}</td><td>${item.countries}</td><td>${item.feature}</td></tr>`)
      .join("");
  }

  contFilter.addEventListener("change", () => renderContinents(contFilter.value));
  renderContinents("all");
}

// countries & capitals search + add
const capBody = document.getElementById("capitalsBody");
if (capBody) {
  let pairs = [
    { country: "India", capital: "New Delhi" },
    { country: "Japan", capital: "Tokyo" },
    { country: "France", capital: "Paris" },
    { country: "Canada", capital: "Ottawa" },
    { country: "Brazil", capital: "Brasilia" }
  ];

  const searchBox = document.getElementById("countrySearch");
  const newCountry = document.getElementById("newCountry");
  const newCapital = document.getElementById("newCapital");
  const capMsg = document.getElementById("capMsg");

  function showPairs(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = pairs.filter(
      (item) => item.country.toLowerCase().includes(q) || item.capital.toLowerCase().includes(q)
    );
    capBody.innerHTML = filtered.length
      ? filtered.map((p) => `<tr><td>${p.country}</td><td>${p.capital}</td></tr>`).join("")
      : `<tr><td colspan="2">No matching country or capital.</td></tr>`;
  }

  searchBox.addEventListener("input", () => showPairs(searchBox.value));

  document.getElementById("addPairBtn").addEventListener("click", () => {
    const c = newCountry.value.trim();
    const cap = newCapital.value.trim();
    if (!c || !cap) {
      capMsg.textContent = "Enter both country and capital.";
      return;
    }
    pairs.push({ country: c, capital: cap });
    newCountry.value = "";
    newCapital.value = "";
    showPairs(searchBox.value);
    capMsg.textContent = `Added ${c} -> ${cap}`;
  });

  showPairs();
}

// random geographical facts
const nextFactBtn = document.getElementById("nextFactBtn");
const factCard = document.getElementById("factCard");
if (nextFactBtn && factCard) {
  const facts = [
    "Russia spans eleven time zones across Europe and Asia.",
    "The Pacific Ocean is deeper and wider than all landmasses combined.",
    "Lake Baikal in Siberia is the deepest freshwater lake on Earth.",
    "Iceland sits along the Mid-Atlantic Ridge and has active geothermal areas."
  ];

  nextFactBtn.addEventListener("click", () => {
    const pick = facts[Math.floor(Math.random() * facts.length)];
    factCard.textContent = pick;
  });
}

// quiz validation + scoring
const geoQuizForm = document.getElementById("geoQuizForm");
if (geoQuizForm) {
  geoQuizForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("learnerName");
    const errBox = document.getElementById("learnerErr");
    const scoreBox = document.getElementById("quizScoreMsg");
    const name = nameInput.value.trim();

    errBox.textContent = "";
    scoreBox.textContent = "";

    if (name.length < 2) {
      errBox.textContent = "Please enter your name.";
      return;
    }

    const a1 = document.getElementById("gq1").value;
    const a2 = document.getElementById("gq2").value;
    const a3 = document.getElementById("gq3").value;

    if (!a1 || !a2 || !a3) {
      scoreBox.textContent = "Please answer all three questions.";
      return;
    }

    let pts = 0;
    if (a1 === "Asia") pts++;
    if (a2 === "Tokyo") pts++;
    if (a3 === "Amazon") pts++;

    scoreBox.textContent = `${name}, you scored ${pts} out of 3.`;
  });
}