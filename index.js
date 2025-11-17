const apiKey = "feac1c1f878a4a54907122652251111";
const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=`;

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city);

    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else{
        var data = await response.json();       

    console.log(data);
    document.querySelector(".city").innerHTML = data.location.name;
    document.querySelector(".temp").innerHTML = Math.round(data.current.temp_c) + "°C";
    document.querySelector(".humidity").innerHTML = data.current.humidity + "%";
    document.querySelector(".wind").innerHTML = data.current.wind_kph + "km/h";

    if(data.weather[0].condition == "Clouds"){
        weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].condition == "Clear"){
        weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].condition == "Rain"){
        weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].condition == "Drizzle"){
        weatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].condition == "Mist"){
        weatherIcon.src = "images/mist.png";
    } 

    document.querySelector("weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}
    }
    

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
} )


