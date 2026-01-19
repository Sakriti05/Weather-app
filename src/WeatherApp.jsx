import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import {useState} from "react";
import "./WeatherApp.css";

export default function WeatherApp(params) {
     const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feels_like:"hot",
        humidity: 36,
        temp: 35.47,
        tempMax: 35.47,
        tempMin: 35.47,
        weather: "few clouds",
    
     });

     let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
     }


    return (
      <div className="WeatherApp">
        <h1>Weather App</h1>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info = {weatherInfo}/>
      </div>
    );  
}