// Dummy weather data
const weatherData = {
    "New York": { temp: "15°C", desc: "Sunny", emoji: "☀️" },
    "London": { temp: "10°C", desc: "Cloudy", emoji: "☁️" },
    "Paris": { temp: "12°C", desc: "Rainy", emoji: "🌧️" },
    "Tokyo": { temp: "20°C", desc: "Clear Sky", emoji: "🌤️" },
    "Mumbai": { temp: "30°C", desc: "Hot", emoji: "🔥" }
};

const cityInput = document.getElementById('city-input');
const getWeatherBtn = document.getElementById('get-weather-btn');

const cityNameEl = document.getElementById('city-name');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const emojiEl = document.getElementById('emoji');

getWeatherBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if(city === "") {
        alert("Please enter a city name");
        return;
    }

    if(weatherData[city]){
        const data = weatherData[city];
        cityNameEl.textContent = `City: ${city}`;
        temperatureEl.textContent = `Temperature: ${data.temp}`;
        descriptionEl.textContent = `Description: ${data.desc}`;
        emojiEl.textContent = `Weather: ${data.emoji}`;
    } else {
        cityNameEl.textContent = "";
        temperatureEl.textContent = "";
        descriptionEl.textContent = "";
        emojiEl.textContent = "";
        alert("City not found in dummy data! Try: New York, London, Paris, Tokyo, Mumbai");
    }

    cityInput.value = "";
});