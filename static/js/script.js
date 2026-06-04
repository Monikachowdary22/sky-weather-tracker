const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const message = document.getElementById("message");
const loader = document.getElementById("loader");
const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const weatherDescription = document.getElementById("weatherDescription");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const condition = document.getElementById("condition");

weatherForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        showMessage("Please enter a city name.");
        return;
    }

    getWeather(city);
});

function showMessage(text) {
    message.textContent = text;
}

function showLoading() {
    loader.classList.add("active");
    weatherCard.classList.add("hidden");
    showMessage("Fetching weather data...");
}

function hideLoading() {
    loader.classList.remove("active");
}

async function getWeather(city) {
    showLoading();

    try {
        const response = await fetch(`/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            showMessage(data.error || "Something went wrong. Please try again.");
            setWeatherBackground("cloudy", false);
            return;
        }

        updateWeatherCard(data);
        setWeatherBackground(data.condition, data.is_night);
        showMessage("Weather updated successfully.");
    } catch (error) {
        showMessage("Unable to connect to the server. Please try again.");
        setWeatherBackground("cloudy", false);
    } finally {
        hideLoading();
    }
}

function updateWeatherCard(data) {
    cityName.textContent = `${data.city}, ${data.country}`;
    weatherDescription.textContent = data.description;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.icon}@2x.png`;
    weatherIcon.alt = `${data.description} icon`;
    temperature.textContent = data.temperature;
    humidity.textContent = `${data.humidity}%`;
    windSpeed.textContent = `${data.wind_speed} m/s`;
    condition.textContent = data.condition;

    weatherCard.classList.remove("hidden");
}

function setWeatherBackground(weatherCondition, isNight) {
    const conditionText = weatherCondition.toLowerCase();
    const body = document.body;

    body.className = "";

    if (isNight) {
        body.classList.add("weather-night");
    } else if (conditionText.includes("thunderstorm")) {
        body.classList.add("weather-thunderstorm");
    } else if (conditionText.includes("rain") || conditionText.includes("drizzle")) {
        body.classList.add("weather-rainy");
    } else if (conditionText.includes("snow")) {
        body.classList.add("weather-snowy");
    } else if (conditionText.includes("cloud")) {
        body.classList.add("weather-cloudy");
    } else if (conditionText.includes("clear") || conditionText.includes("sun")) {
        body.classList.add("weather-sunny");
    } else {
        body.classList.add("weather-cloudy");
    }
}
