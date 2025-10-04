const countryName = new URLSearchParams(location.search).get("name");

// Select DOM elements
const flagImage = document.querySelector(".flag-container img");
const countryNameH1 = document.querySelector(".details-container h1");
const nativeName = document.querySelector(".native-name");
const population = document.querySelector(".population");
const region = document.querySelector(".region");
const subRegion = document.querySelector(".sub-region");
const capital = document.querySelector(".capital");
const topLevelDomain = document.querySelector(".top-level-domain");
const currencies = document.querySelector(".currencies");
const languages = document.querySelector(".languages");
const bordersList = document.querySelector(".border-countries");

// Fetch country details
fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
  .then((res) => res.json())
  .then(([country]) => {
    // Flag
    flagImage.src = country.flags?.svg || country.flags?.png || "";
    flagImage.alt = `${country.name.common} flag`;

    // Basic Info
    countryNameH1.innerText = country.name.common;
    population.innerText = country.population.toLocaleString("en-IN");
    region.innerText = country.region;
    topLevelDomain.innerText = country.tld?.join(", ") || "N/A";

    // Optional Info
    capital.innerText = country.capital?.[0] || "N/A";
    subRegion.innerText = country.subregion || "N/A";
    nativeName.innerText =
      Object.values(country.name.nativeName || {})[0]?.common ||
      country.name.common;

    if (country.currencies) {
      currencies.innerText = Object.values(country.currencies)
        .map((c) => c.name)
        .join(", ");
    } else {
      currencies.innerText = "N/A";
    }

    if (country.languages) {
      languages.innerText = Object.values(country.languages).join(", ");
    } else {
      languages.innerText = "N/A";
    }

    // Border Countries
    if (country.borders) {
      country.borders.forEach((border) => {
        fetch(`https://restcountries.com/v3.1/alpha/${border}`)
          .then((res) => res.json())
          .then((borderCountry) => {
            const data = Array.isArray(borderCountry)
              ? borderCountry[0]
              : borderCountry;

            const borderLink = document.createElement("a");
            borderLink.innerText = data.name.common;
            borderLink.href = `country.html?name=${data.name.common}`;
            bordersList.appendChild(borderLink);
          });
      });
    }
  })
  .catch((err) => {
    console.error("Error fetching country:", err);
  });

// ✅ Dark mode toggle (persist with localStorage)
const themeChanger = document.querySelector(".theme-changer");

function applyTheme() {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}

if (themeChanger) {
  themeChanger.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// Apply theme on page load
applyTheme();
