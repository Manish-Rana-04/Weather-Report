document.addEventListener("DOMContentLoaded", () => {
  const inputdata = document.querySelector(".input-text");
  const check_btn = document.querySelector(".submit-btn");
  const weather_info = document.querySelector(".weather-data");
  const inputcity = document.querySelector(".city");
  const inputtemp = document.querySelector(".temperature");
  const inputdes = document.querySelector(".description");
  const inputerror = document.querySelector(".error");

  const API_Key = "3c1ecaa7ce79f7ef7a2c1b9fa9b3f4a7";  // Weather API

  check_btn.addEventListener("click", getWeather);  // onclick button

  inputdata.addEventListener("keydown", (event) => {  // on press enter button
    if (event.key == "Enter") {
      getWeather();
    }
  });

  async function getWeather() {   // get weather data
    const input = inputdata.value.trim();
    if (!input) return;

    try {
      const fetched_data = await fetchData(input);
      displayData(fetched_data);
      inputdata.value = "";
    } catch (error) {
      fetchError();
    }
  }

  async function fetchData(input) {  // fetch weather data from API
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&units=metric&appid=${API_Key}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log(data);
    return data;
  }

  function displayData(weather) {  // Display fetched data
    const { name, main } = weather;

    weather_info.classList.remove("hidden");
    inputerror.classList.add("hidden");

    inputcity.textContent = name;
    inputtemp.textContent = `Temperature : ${main.temp}`;
    inputdes.textContent = `Weather : ${weather.weather[0].description}`;
  }

  function fetchError() {  // display error
    weather_info.classList.remove("hidden");
    inputerror.classList.add("hidden");
  }
});
