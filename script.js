const apiKey = "f435434d35d31e0461e6d0be748dec8a";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (response.status === 404) {
            document.querySelector(".error").style.display = "block";
            document.querySelector(".weather").style.display = "none";
            return;
        }

        const data = await response.json();
        console.log(data);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        const temperature = data.main.temp;
        const condition = data.weather[0].main;

        // Temperature priority for Antarctica & cold regions
        if (temperature <= 0) {
            weatherIcon.src = "assets/snow.png"; 
        } else if (condition === "Snow") {
            weatherIcon.src = "assets/snow.png";
        } else if (condition === "Clouds") {
            weatherIcon.src = "assets/clouds.png";
        } else if (condition === "Clear") {
            weatherIcon.src = "assets/clear.png";
        } else if (condition === "Rain") {
            weatherIcon.src = "assets/rain.png";
        } else if (condition === "Drizzle") {
            weatherIcon.src = "assets/drizzle.png";
        } else if (["Mist", "Fog", "Haze"].includes(condition)) {
            weatherIcon.src = "assets/mist.png";
        } else {
            weatherIcon.src = "assets/default.png";
        }

        // Fallback if icon not found
        weatherIcon.onerror = () => {
            weatherIcon.src = "assets/default.png";
        };

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

    } catch (error) {
        console.error("Error fetching weather data:", error);
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
