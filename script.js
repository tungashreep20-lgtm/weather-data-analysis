// script.js

let chart;

async function getWeather(){

    const city = document.getElementById("cityInput").value;
    const weatherBox = document.getElementById("weatherBox");

    const API_KEY = "904b5ac9ba3cd28841caf4ae7c0bbb4d";

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if(data.cod == "404"){
        weatherBox.innerHTML = `<h2>❌ City Not Found</h2>`;
        return;
    }

    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;

    weatherBox.innerHTML = `
        <h2>${data.name} 🌍</h2>
        <p>🌡 Temperature: ${temp} °C</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>💨 Wind Speed: ${wind} m/s</p>
        <p>☁ Condition: ${data.weather[0].description}</p>
    `;

    drawChart(temp, humidity, wind);
}

function drawChart(temp, humidity, wind){

    const ctx = document.getElementById("weatherChart");

    if(chart){
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type:'bar',
        data:{
            labels:['Temperature','Humidity','Wind'],
            datasets:[{
                label:'Weather Analysis',
                data:[temp, humidity, wind]
            }]
        }
    });
}