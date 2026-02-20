import React from 'react'


import '../App.css'

const TodayWeather = ({todayData}) => {
    
  return (
    <div className='today'>
        <h3>{todayData.main.temp}°C</h3>
        <p>Wind: {todayData.wind.speed} km/hr</p>
        <p>Humidity: {todayData.main.humidity}%</p>
        <p>{todayData.weather[0].description}</p>
        <h3>{todayData.name}</h3>
    </div>
  );
};

export default TodayWeather