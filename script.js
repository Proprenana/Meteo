document.addEventListener("DOMContentLoaded", function () {
  const selectVille = document.getElementById("select-ville");
  const tempEl = document.getElementById("meteo-temp");
  const descEl = document.getElementById("meteo-desc");
  const ventEl = document.getElementById("meteo-vent");
  const titreEl = document.getElementById("meteo-titre");

  if (!selectVille) return;

  function appliquerFondGlobal(code) {
    const body = document.body;
    
    if (code === 0 || code === 1) {
      body.className = "fond-soleil";
    } else if ((code >= 51 && code <= 65) || (code >= 80 && code <= 82)) {
      body.className = "fond-pluie";
    } else if (code >= 95) {
      body.className = "fond-orage";
    } else {
      body.className = "fond-nuage";
    }
  }

  function chargerMeteo() {
    const [lat, lon, nom] = selectVille.value.split(",");
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    if (titreEl) titreEl.textContent = "Météo à " + nom;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const meteo = data.current_weather;
        const codeActuel = meteo.weathercode;

        if (tempEl) tempEl.textContent = Math.round(meteo.temperature) + "°C";
        if (ventEl) ventEl.textContent = "Vent : " + meteo.windspeed + " km/h";

        const descriptions = {
          0: "Ciel dégagé", 1: "Plutôt dégagé", 2: "Partiellement nuageux", 3: "Nuageux",
          45: "Brouillard", 51: "Bruine légère", 61: "Pluie légère", 63: "Pluie modérée",
          65: "Forte pluie", 80: "Averses légères", 81: "Averses modérées", 95: "Orage"
        };
        if (descEl) descEl.textContent = descriptions[codeActuel] || "Conditions variables";

        appliquerFondGlobal(codeActuel);
      })
      .catch(() => {
        if (descEl) descEl.textContent = "Impossible de charger la météo.";
      });
  }

  selectVille.addEventListener("change", chargerMeteo);
  chargerMeteo();
});