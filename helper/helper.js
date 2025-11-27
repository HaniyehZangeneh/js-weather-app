const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const loader = document.getElementById("loader");
const weatherContent = document.getElementById("weather-content");

const showLoader = () => {
  loader.style.display = "block";
  weatherContent.style.display = "none";
};

const hideLoader = () => {
  loader.style.display = "none";
  weatherContent.style.display = "block";
};

export { showLoader, hideLoader, weekDays };
