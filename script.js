const apiKey = "f0af0bec9ed9d8dabfcc7f4f0a8609f4";

let unit = "metric"; // metric = Celsius, imperial = Fahrenheit

function toggleUnit() {
  unit = unit === "metric" ? "imperial" : "metric";
  getWeather();
}

function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Enter a city name");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        document.getElementById("weather").innerHTML = "City not found ❌";
        return;
      }

      document.getElementById("weather").innerHTML = `
        <p><b>${data.name}, ${data.sys.country}</b></p>
        <p>🌡 Temperature: ${data.main.temp}°</p>
        <p>☁ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind: ${data.wind.speed}</p>
      `;

      getForecast(city);
    });
}

function getForecast(city) {
  fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      const forecastDiv = document.getElementById("forecast");
      forecastDiv.innerHTML = "";

      for (let i = 0; i < data.list.length; i += 8) {
        const day = data.list[i];
        forecastDiv.innerHTML += `
          <div>
            📅 ${day.dt_txt.split(" ")[0]} - ${day.main.temp}°
          </div>
        `;
      }
    });
}
