import { hideLoader, showLoader, weekDays } from "./helper/helper.js";
import {
  getCurrentWeatherByCityname,
  getCurrentWeatherByCoords,
  getForecastWeatherByCityname,
  getForecastWeatherByCoords,
} from "./utils/httpReq.js";
import { showModal } from "./utils/modals.js";

const searchInput = document.querySelector("input");
const searchButton = document.getElementById("search-button");
const locationButton = document.getElementById("location-icon");
const weatherContent = document.getElementById("weather-content");
const forecastContainer = document.getElementById("forecast");

const renderCurrentWeather = (data) => {
  if (!data) return;
  const weatherJsx = `
    <h1>${data.name}.${data.sys.country}</h1>
    <div id="main">
      <img alt="weather icon" src="https://openweathermap.org/img/wn/${
        data.weather[0].icon
      }@2x.png" />
      <span>${data.weather[0].main}</span>
      <p>${Math.round(data.main.temp)} °C</p>
    </div>
    <div id="info">
      <p>Humidity : <span>${data.main.humidity} %</span></p>
      <p>Speed : <span>${data.wind.speed} m/s</span></p>
    </div>
  `;
  weatherContent.innerHTML = weatherJsx;
};

const renderForecastWeather = (data) => {
  if (!data) return;
  forecastContainer.innerHTML = "";
  const newData = data.list.filter((i) => i.dt_txt.endsWith("12:00:00"));
  newData.forEach((item) => {
    const forecastJsx = `
     <div>
      <img alt="weather icon" src="https://openweathermap.org/img/wn/${
        item.weather[0].icon
      }@2x.png" />
      <h3>${weekDays[new Date(item.dt * 1000).getDay()]}</h3>
      <p>${item.main.temp} °C</p>
      <p>${item.weather[0].main}</p>
     </div>
  `;
    forecastContainer.innerHTML += forecastJsx;
  });
};

const searchHandler = async () => {
  const cityName = searchInput.value;
  if (!cityName) {
    showModal("Missing input: Please provide a city name.");
    return;
  }

  showLoader();

  try {
    const currentData = await getCurrentWeatherByCityname(cityName);
    renderCurrentWeather(currentData);
    const forecastData = await getForecastWeatherByCityname(cityName);
    renderForecastWeather(forecastData);
    hideLoader();
  } catch (error) {
    showModal("Something went wrong try again later");
    hideLoader();
  }
};

async function getLocationByIP() {
  try {
    const res = await fetch("http://ip-api.com/json/");
    const data = await res.json();
    const { lat, lon } = data;
    const weatherData = await getCurrentWeatherByCoords(lat, lon);
    renderCurrentWeather(weatherData);
    const forecastData = await getForecastWeatherByCoords(lat, lon);
    renderForecastWeather(forecastData);
  } catch (err) {
    showModal("IP-based geolocation failed:", err.message);
  }
}

const initHandler = async () => {
  showLoader();
  try {
    const currentData = await getCurrentWeatherByCityname("tehran");
    renderCurrentWeather(currentData);
    const forecastData = await getForecastWeatherByCityname("tehran");
    renderForecastWeather(forecastData);
  } catch (error) {
    showModal("Something went wrong try again later");
    hideLoader();
  }
  hideLoader();
};

searchButton.addEventListener("click", searchHandler);
locationButton.addEventListener("click", getLocationByIP);
window.addEventListener("DOMContentLoaded", initHandler);
