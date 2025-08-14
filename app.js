const apiKey = "beffaa43a97d2f888e8426f896762d00";
const searchBar = document.getElementById("searchBar");
const searchBtn = document.querySelector(".button");


searchBtn.addEventListener("click", () => {
    const city = searchBar.value.trim();
    if (city) {
        getWeather(city);
        getForecast(city);
        
        getFivedays(city);
        
    } else {
        alert("Lütfen bir şehir adı giriniz!");
    }
});

searchBar.addEventListener('keydown', function (event) {

    if (event.key === 'Enter') {

        event.preventDefault();

        searchBtn.click();
    }
});

function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                Error("Şehir bulunamadı!");
            }
            return response.json();
        })
        .then(data => {
            document.querySelector(".city").textContent = `${data.name}, ${data.sys.country}`;
            document.querySelector(".sicaklik").textContent = `${Math.round(data.main.temp)}°C`;
            document.querySelector(".durum").textContent = data.weather[0].description;

            const iconCode = data.weather[0].icon;
            document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        })
        .catch(error => {
            alert(error.message);
        });
}
function getForecast(city){
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    fetch(forecastUrl)
        .then(response => {
            if (!response.ok) throw new
                Error("Şehir bulunamadı!");
            
            return response.json();
       } )
        .then(data => {
            displayHourlyForecast(data.list);
        })
        .catch(error => {
            alert(error.message);
        });

    }
function displayHourlyForecast(hourlyData) {
    const hourlyForecastDiv = document.getElementById('hourly-forecast');
    hourlyForecastDiv.innerHTML='<h2 id="hourly-heading"></h2>';

    const next24Hours = hourlyData.slice(0, 8); 

    next24Hours.forEach(item => {
        const dateTime = new Date(item.dt * 1000); 
        const hour = dateTime.getHours().toString().padStart(2,"0");
        const temperature = Math.round(item.main.temp); 
        const iconCode = item.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}.png`;

        const hourlyItemHtml = `
            <div class="hourly-item">
                <span>${hour}:00</span>
                <img src="${iconUrl}" alt="Hourly Weather Icon">
                <span>${temperature}°C</span>
            </div>
        `;

        hourlyForecastDiv.innerHTML += hourlyItemHtml;
    });
}



 function getFivedays(city){
     const fivedaysUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;/*&lang=tr*/
    
     fetch(fivedaysUrl)
     .then(response=>{
         if (!response.ok) throw new
         Error("Şehir bulunamadı!");
         return response.json();
    
     })
    

     .then (data=>{
         displayDailyForecast(data.list);
     })

     .catch(error=>{
         alert(error.message);
     });

    function displayDailyForecast(list){
        
    const dailyData = {};
    list.forEach(item => {
        const dateObj = new Date(item.dt * 1000);
        const date = dateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
        
        
        if (!dailyData[date]) {
            dailyData[date] = { temps: [], icon: item.weather[0].icon };
 }
        dailyData[date].temps.push(item.main.temp);
    });

    
    const dateEls = document.querySelectorAll(".forecast-item-date");
    const imgEls = document.querySelectorAll(".forecast-item img");
    const tempEls = document.querySelectorAll(".forecast-item-temp");

    
    Object.keys(dailyData).slice(0, 5).forEach((date, index) => {

        
        const avgTemp = Math.round(
            dailyData[date].temps.reduce((a, b) => a + b) / dailyData[date].temps.length


        );
        dateEls[index].textContent = date;

        imgEls[index].src = `https://openweathermap.org/img/wn/${dailyData[date].icon}.png`;
        tempEls[index].textContent = `${avgTemp}°C`;
    });
    }
}


