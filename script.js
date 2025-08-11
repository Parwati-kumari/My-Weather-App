const apiKey = "f435434d35d31e0461e6d0be748dec8a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status === 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        const data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        let weatherCondition = data.weather[0].main;
        let temperature = data.main.temp;

        // Weather image logic
        if (weatherCondition === "Clouds") {
            weatherIcon.src = "assets/clouds.png";
        } else if (weatherCondition === "Clear") {
            weatherIcon.src = "assets/clear.png";
        } else if (weatherCondition === "Rain") {
            weatherIcon.src = "assets/rain.png";
        } else if (weatherCondition === "Drizzle") {
            weatherIcon.src = "assets/drizzle.png";
        } else if (weatherCondition === "Mist" || weatherCondition === "Fog" || weatherCondition === "Haze") {
            weatherIcon.src = "assets/mist.png";
        } else if (weatherCondition === "Snow" || temperature <= 0) {
            weatherIcon.src = "assets/snow.png"; // For Antarctica / minus degree
        }  else {
            weatherIcon.src = "assets/default.png"; // Default fallback
        }

        // Fallback if image not found
        weatherIcon.onerror = () => {
            weatherIcon.src = "assets/default.png";
        };

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
