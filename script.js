const apiKey = "5ad6d04252604c139f1ce22f91d8cc01";

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("Enter a city name");
        return;
    }

    // Current weather
    const currentURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // 5-day forecast
    const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const currentRes = await fetch(currentURL);
        const currentData = await currentRes.json();

        const forecastRes = await fetch(forecastURL);
        const forecastData = await forecastRes.json();

        displayCurrent(currentData);
        displayForecast(forecastData);

    } catch (error) {
        console.error(error);
        alert("Error fetching data");
    }
}

function displayCurrent(data) {
    const weatherDiv = document.getElementById("currentWeather");

    weatherDiv.innerHTML = `
        <h2>${data.name}</h2>
        <p>${data.weather[0].main}</p>
        <p>${data.main.temp}°C</p>
    `;
}

function displayForecast(data) {
    const forecastDiv = document.getElementById("forecast");
    forecastDiv.innerHTML = "";

    // Pick one forecast per day (every 8th item = 24 hrs)
    const daily = data.list.filter((item, index) => index % 8 === 0);

    daily.forEach(day => {
        const date = new Date(day.dt_txt).toDateString();

        const card = `
            <div class="forecast-card">
                <p>${date}</p>
                <p>${day.main.temp}°C</p>
                <p>${day.weather[0].main}</p>
            </div>
        `;

        forecastDiv.innerHTML += card;
    });
}