const apiKey = "05171afe4d0a7f5884d5c4000360aff3";


const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

const url = (city) => `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

async function getWeatherByLocation(city) {
    const resp = await fetch(url(city));
    const data = await resp.json();

    if(data.cod === "404") {
        main.innerHTML = "<h2>City not found</h2>";
        return;
    }

    addWeatherToPage(data);
}

function addWeatherToPage(data) {
    const temp = Math.floor(data.main.temp - 273.15);

    const weather = document.createElement('div');
    weather.classList.add('weather');

    weather.innerHTML = `
        <h2>
          <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
          ${temp}°C
          <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />
        </h2>
        <small>${data.weather[0].main}</small>
    `;

    main.innerHTML = "";
    main.appendChild(weather);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = search.value.trim();
    if(city) getWeatherByLocation(city);
});
