import React from 'react'
import { useEffect, useState } from 'react'
import WeeklyWeather from './components/WeeklyWeather'
import TodayWeather from './components/TodayWeather'
import './App.css'
import Header from './components/Header';
import logo from "./assets/logo2.jpeg"



const App = () => {
    const [data, setdata] = useState([]);
    const [error , setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [todayData, settodayData] = useState(null);
    const [city, setCity] = useState("Gurgaon");
    
    
    
        const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    
        const fetchWeather =async (cityName) => {
            try{
                setLoading(true);
                setError(null);

                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`
                    
                );
                if(!response.ok){
                    throw new Error ("Failed to fetch weather data")
                }

                const result = await response.json();

                settodayData(result.list[0])
                

                const dailyData = result.list.filter(item => item.dt_txt.includes("12:00:00")
            );
            setdata(dailyData);

            }
            catch(error){
                setError(error.message);
            }finally{
                setLoading(false);
            }
        };

        useEffect(() => {
          fetchWeather(city);
        }, []);


    const searchWeather = () => {
        if(city.trim() === "")
            return;
        fetchWeather(city);
    };
        

  return (
    <div className='container'>
        <div className="header">
            
            
            <img src={logo} alt="logo" className='logo' />
            <h1 className='gradient-text'>Search Weather by City Name</h1>
        </div>
        
        
        
        
        
        <Header setCity ={setCity}
        searchWeather = {searchWeather}/>
        
        <section className='Hero'>
            <h1>Today Weather :</h1>
           { todayData && <TodayWeather todayData={todayData } />}
        </section>

        <div className="main">
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            <WeeklyWeather data={data} />
        </div>

        
        
        
        
    </div>
  )
}

export default App


