const inputbox = document.querySelector('.inputbox');
const searchbtn = document.getElementById('searchbtn');
const weather_img = document.querySelector('.weatherimg');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('windspeed');

const location_not_found = document.querySelector('.locationNotFound');

const weatherbody = document.querySelector('.weatherbody');

async function checkWeather (city){
    const api_key = "a9c377078a013ca099d27b21d77b477f";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    const weather_data = await fetch(`${url}`).then(response => response.json());

    console.log(weather_data)
    
    if (weather_data.cod === `404`){
        location_not_found.style.display="flex";
        weatherbody.style.display="none";
        console.log('error');
        return;
    }
    location_not_found.style.display = "none";
    weatherbody.style.display="flex";
    temperature.innerHTML=`${Math.round(weather_data.main.temp - 273.15)}ºC`;
    description.innerHTML=`${weather_data.weather[0].description}`;
    humidity.innerHTML =`${weather_data.main.humidity}%`;
    wind_speed.innerHTML= `${weather_data.wind.speed}Km/Hr`;

    switch(weather_data.weather[0].main){
        case 'Clouds':
               weather_img.src="./Assets/cloud.png";
               break;
        case 'Clear':
               weather_img.src="./Assets/clear.png";
               break;   
        case 'Rain':
               weather_img.src="./Assets/rain.png";
               break;   
        case 'Mist':
               weather_img.src="./Assets/mist.png";
               break;   
        case 'Snow':
               weather_img.src="./Assets/snow.png";
               break;   
    }
}

searchbtn.addEventListener('click',()=>{
    checkWeather(inputbox.value.trim())
})