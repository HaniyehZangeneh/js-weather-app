import { showModal } from "./modals.js";

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = "95368382c05430c1530fabb453158a2a";

const getCurrentWeatherByCityname = async (city) => {
  try {
    const data = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const json = await data.json();
    if (json.cod === 200 || json.cod === "200") {
      return json;
    } else {
      showModal(json.message);
      return null;
    }
  } catch (error) {
    showModal(json.message);
  }
};

const getCurrentWeatherByCoords = async (lat, lon) => {
  try {
    const data = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const json = await data.json();
    if (json.cod === 200 || json.cod === "200") {
      return json;
    } else {
      showModal(json.message);
      return null;
    }
  } catch (error) {
    showModal(json.message);
  }
};

const getForecastWeatherByCityname = async (city) => {
  try {
    const data = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    const json = await data.json();
    if (json.cod === 200 || json.cod === "200") {
      return json;
    } else {
      showModal(json.message);
      return null;
    }
  } catch (error) {
    showModal(json.message);
  }
};

const getForecastWeatherByCoords = async (lat, lon) => {
  try {
    const data = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const json = await data.json();
    if (json.cod === 200 || json.cod === "200") {
      return json;
    } else {
      showModal(json.message);
      return null;
    }
  } catch (error) {
    showModal(json.message);
  }
};

export {
  getCurrentWeatherByCityname,
  getCurrentWeatherByCoords,
  getForecastWeatherByCityname,
  getForecastWeatherByCoords,
};
