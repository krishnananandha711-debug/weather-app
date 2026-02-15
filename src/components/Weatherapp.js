import React, { useState, useEffect,useRef } from "react";
import "./Weatherapp.css";
import axios from "axios";
import {gsap} from "gsap";
import {WiHumidity} from "react-icons/wi";


const API_KEY = "4b7d74a8325015f2be72499c574a715a";

const Weatherapp = () => {
  const [city, setCity] = useState("London");
  const [search, setSearch] = useState("London");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const headingRef=useRef(null);
  const fadeRef=useRef(null);

  useEffect(()=>{
    gsap.fromTo(headingRef.current,{x:-200,opacity:0},{x:0,opacity:1,duration:1.5,ease:"power3.out"});
    gsap.fromTo(".weather",{opacity:0},{opacity:1,duration:2,ease:"Power2.out"});
    
  },[]);

  // Fetch weather + forecast
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError("");

        // Current Weather API
        const weatherRes = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
        );

        // 5 Day Forecast API
        const forecastRes = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${search}&appid=${API_KEY}&units=metric`
        );

        setWeather(weatherRes.data);

        // Filter forecast to get one per day (every 24h)
        const dailyForecast = forecastRes.data.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );

        setForecast(dailyForecast);
        setLoading(false);
      } catch (err) {
        setError("City not found!");
        setLoading(false);
      }
    };

    fetchWeather();
  }, [search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(city);
  };

  return (
    <div  className="weather-tab">
      <h2 ref={headingRef}>Weather App</h2>
     <div className="weather"></div>
      
      <form onSubmit={handleSearch} className="search" ref={fadeRef}>
        <input className="inp"
          type="text"
          value={city}
          placeholder="Enter city"
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="btn" type="submit"><i id="i1" className="fa-solid fa-magnifying-glass search-icon"></i></button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

    
      {weather && (
        
          <div className="both">
          
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon" className="wimg"
          />
          <h3>
            {weather.name}, {weather.sys.country}
          </h3>

          <h1>{Math.round(weather.main.temp)}°C</h1>
          
          <div className="bottom">
            
          <div className="a"><i className="fa-solid fa-droplet"></i>
          <p className="H">Humidity: {weather.main.humidity}%</p></div>
           <div className="b"><i className="fa-solid fa-wind"></i>
          <p className="W">Wind Speed: {weather.wind.speed} m/s</p></div>
          </div>
        </div>
      )}

  
      {forecast.length > 0 && (
        <div>
          <h3 className="f" ref={headingRef}>5-Day Forecast</h3>
          <div className="forecast">
            {forecast.map((day, index) => (
              <div key={index} className="cast">
                <p>
                  {new Date(day.dt_txt).toLocaleDateString('en-US',{weekday:'long'})}
                </p>

                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                  alt="forecast icon"
                />

                <p>{Math.round(day.main.temp)}°C</p>
               
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Weatherapp;
