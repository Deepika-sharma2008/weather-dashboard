

const table = document.getElementById("weatherdata");
let weatherHistory = [];
function updatetable(response) {

    weatherHistory.unshift({
        city: response.name,
        temp: response.main.temp,
        temp_min: response.main.temp_min,
        feels_like: response.main.feels_like,
        humidity: response.main.humidity,
        speed: response.wind.speed,
        degree: response.wind.deg,
        sunrise: response.sys.sunrise,
        sunset: response.sys.sunset,
    });
if(weatherHistory.length>4){
    weatherHistory.pop()
}


table.innerHTML=" ";
weatherHistory.forEach(item=>{
    table.innerHTML+=
    `
        <tr>
            <th scope="row" class="text-start">${item.city}</th>
            <td>${item.temp}</td>
            <td>${item.temp_max}</td>
            <td>${item.temp_min}</td>
            <td>${item.feels_like}</td>
            <td>${item.humidity}</td>
            <td>${item.speed}</td>   
            <td>${item.degree}</td>              
            <td>${item.sunris}</td>      
            <td>${item.sunset}</td>
        </tr>
    `;
});

}

   
//find current weather
const getWeather = (city) => {
    cityName.innerHTML = city

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR-API-KEY&units=metric`)
        .then(res => res.json())
        .then((response) => {
            console.log(response);

            temp.innerHTML = response.main.temp
            temp1.innerHTML = response.main.temp
            temp_max.innerHTML = response.main.temp_max
            temp_min.innerHTML = response.main.temp_min
            feels_like.innerHTML = response.main.feels_like
            humidity.innerHTML = response.main.humidity
            humidity1.innerHTML = response.main.humidity
            speed.innerHTML = response.wind.speed
            speed1.innerHTML = response.wind.speed
            degree.innerHTML = response.wind.deg
            sunrise.innerHTML = response.sys.sunrise
            sunset.innerHTML = response.sys.sunset

            updatetable(response);
        })
        .catch(err => console.error(err));


}
submit.addEventListener("click", (e) => {
    e.preventDefault()
    getWeather(city.value)
})
getWeather("Jaipur")
