// script.js

const countriesContainer = document.querySelector('.countries-container');
const filterByRegion = document.querySelector('.filter-by-region');
const searchInput = document.querySelector('.search-container input');
const themeChanger = document.querySelector('.theme-changer');

let allCountriesData = [];

/** Show shimmer loader before data loads */
function showShimmer(count = 8) {
  countriesContainer.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const shimmer = document.createElement("div");
    shimmer.className = "shimmer-card";
    countriesContainer.appendChild(shimmer);
  }
}

/** Show a simple message inside countries container */
function showMessage(text, isError = false) {
  countriesContainer.innerHTML = `<p style="padding:24px; color:${isError ? '#e74c3c' : '#333'}">${text}</p>`;
}

/** Render countries */
function renderCountries(data) {
  if (!Array.isArray(data) || data.length === 0) {
    showMessage('No countries found.');
    return;
  }

  countriesContainer.innerHTML = '';
  const frag = document.createDocumentFragment();

  data.forEach(country => {
    const card = document.createElement('a');
    card.className = 'country-card';
    card.href = `/country.html?name=${encodeURIComponent(country.name.common)}`;
    card.innerHTML = `
      <img src="${country.flags?.svg || ''}" alt="${country.name.common} flag" />
      <div class="card-text">
        <h3 class="card-title">${country.name.common}</h3>
        <p><b>Population: </b>${country.population?.toLocaleString() || 'N/A'}</p>
        <p><b>Region: </b>${country.region || 'N/A'}</p>
        <p><b>Capital: </b>${country.capital?.[0] || 'N/A'}</p>
      </div>
    `;
    frag.appendChild(card);
  });

  countriesContainer.appendChild(frag);
}

/** Load all countries with error handling */
async function loadAllCountries() {
  try {
    showShimmer(); // 👈 shimmer start hote hi dikhana

    const res = await fetch(
      'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population'
    );

    if (!res.ok) {
      const bodyText = await res.text();
      console.error('REST Countries /all returned error', res.status, bodyText);
      showMessage(`Failed to fetch countries (status ${res.status}).`, true);
      return;
    }

    const data = await res.json();

    if (!Array.isArray(data)) {
      console.error('Unexpected API response (not an array):', data);
      showMessage('Unexpected API response.', true);
      return;
    }

    allCountriesData = data;
    renderCountries(allCountriesData);
  } catch (err) {
    console.error('Network / JS error while fetching countries:', err);
    showMessage('Network error while fetching countries.', true);
  }
}

/** Filter by region locally */
if (filterByRegion) {
  filterByRegion.addEventListener('change', () => {
    const val = filterByRegion.value?.trim();
    if (!val) {
      renderCountries(allCountriesData);
      return;
    }
    const filtered = allCountriesData.filter(c => (c.region || '').toLowerCase().includes(val.toLowerCase()));
    renderCountries(filtered);
  });
}

/** Search */
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = (e.target.value || '').trim().toLowerCase();
    if (!q) {
      renderCountries(allCountriesData);
      return;
    }
    const filtered = allCountriesData.filter(c => c.name.common.toLowerCase().includes(q));
    renderCountries(filtered);
  });
}

/** Dark mode toggle */
if (themeChanger) {
  themeChanger.addEventListener('click', () => document.body.classList.toggle('dark'));
}

// Start
loadAllCountries();
