const apiKey = 'd2411d0bbd3fd17ae4339b96b0ac4818';

document.getElementById('weatherForm').addEventListener('submit', function(event) {
  event.preventDefault(); 
  getWeather();
});

function getWeather() {
  const city = document.getElementById('cityInput').value.trim().toLowerCase();
  const resultDiv = document.getElementById('weatherResult');
  const animContainer = document.getElementById('weatherAnimation');
  const body = document.body;

  if (!city) {
    resultDiv.innerHTML = '<div class="alert alert-warning">Please enter a city name.</div>';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) throw new Error('City not found!');
      return response.json();
    })
    .then(data => {
      const { name, main, weather, timezone } = data; 
      const conditionRaw = weather[0].main;
      const condition = conditionRaw.toLowerCase();

      const customIcons = {
        clear: 'icons/clear.png',
        clouds: 'icons/clouds.png',
        rain: 'icons/rain.png',
        snow: 'icons/snow.png',
        thunderstorm: 'icons/thunderstorm.png',
        drizzle: 'icons/raindrop.png'
      };

      const iconPath = customIcons[condition] || 'icons/default.png';

      const now = new Date(Date.now() + timezone * 1000);
      const formatted = now.toUTCString().replace('GMT', '');

      const weatherHTML = `
        <h3>${name}</h3>
        <p>Temperature: ${main.temp}°C</p>
        <p>Humidity: ${main.humidity}%</p>
        <p>Weather: ${weather[0].description}</p>
        <p id="clock">Local Time: ${formatted}</p>
        <img id="weatherIcon" src="${iconPath}" alt="Weather Icon">
      `;

      resultDiv.innerHTML = weatherHTML;

      setInterval(() => {
        const currentTime = new Date();
        const timeString = currentTime.toUTCString();
        const clockElement = document.getElementById('clock');
        if (clockElement) {
          clockElement.innerText = `Current Time: ${timeString}`;
        }
      }, 1000);

      body.className = '';
      switch (condition) {
        case 'clear':
          body.classList.add('clear');
          break;
        case 'rain':
        case 'drizzle':
          body.classList.add('rain');
          break;
        case 'clouds':
          body.classList.add('clouds');
          break;
        case 'snow':
          body.classList.add('snow');
          break;
        case 'thunderstorm':
          body.classList.add('thunderstorm');
          break;
        default:
          body.classList.add('default-bg');
      }
      animContainer.innerHTML = '';

      switch (condition) {
        case 'clouds':
          for (let i = 0; i < 3; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            cloud.style.top = `${20 + i * 10}%`;
            animContainer.appendChild(cloud);
          }
          break;

        case 'rain':
        case 'drizzle':
          for (let i = 0; i < 75; i++) {
            const drop = document.createElement('div');
            drop.className = 'rain-drop';
            drop.style.left = `${Math.random() * 100}%`;
            drop.style.animationDuration = `${0.5 + Math.random()}s`;
            animContainer.appendChild(drop);
          }
          break;

        case 'clear':
          const sun = document.createElement('div');
          sun.className = 'sun';
          animContainer.appendChild(sun);
          break;

        case 'snow':
          for (let i = 0; i < 35; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.style.left = `${Math.random() * 100}%`;
            snowflake.style.animationDuration = `${1 + Math.random() * 2}s`;
            animContainer.appendChild(snowflake);
          }
          break;

        default:
          animContainer.innerHTML = '';
        }

    })
    .catch(error => {
      resultDiv.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
      document.body.className = 'default-bg';
      animContainer.innerHTML = '';
    });
}
