let user_choice = "lahore";
let button = document.querySelector("button");
let data;
let img = document.querySelector("img");
let temp = document.querySelector("#temp");
let city = document.querySelector("#city");
let humidity = document.querySelector("#humidity");
let windSpeed = document.querySelector("#windSpeed");
let description = document.querySelector("#description");

let getData = async () => {
    let api = `https://api.openweathermap.org/data/2.5/weather?q=${user_choice}&units=metric&APPID=73e8ce132e93e1bb5304294543e23b1c`;

    try{
        let response = await fetch(api);

        if(!response.ok) {
            throw Error("some error");
        }

        data = await response.json();
        img.src = get_img();
        temp.innerText = get_temp();
        city.innerText = get_city();
        humidity.innerText = get_humidity();
        windSpeed.innerText = get_wind();
        description.innerText = get_description();
    } catch(err) {
        description.innerText = "City not found or API error";
        temp.innerText = "";
        city.innerText = "-";
        img.src = "";
        humidity.innerText = "-";
        windSpeed.innerText = "-";
    }
}

getData();

let get_img = () => {
    let icon_code = data.weather[0].icon;
    let icon_url = `https://openweathermap.org/img/wn/${icon_code}@2x.png`;
    return icon_url;
}

let get_temp = () => {
    let temp = data.main.temp;
    temp = temp.toFixed(0);
    return `${temp}°C`;
}

let get_city = () => {
    return data.name;
}

let get_humidity = () => {
    let humidity = data.main.humidity;
    return `${humidity}%`;
}

let get_wind = () => {
    let wind = data.wind.speed;
    return `${(wind * 3.6).toFixed(0)} km/h`;
}

let get_description = () => {
    return data.weather[0].description;
}

button.addEventListener('click', () => {
    user_choice = document.querySelector("input").value;
    getData();

})
