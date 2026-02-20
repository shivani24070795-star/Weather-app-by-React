
import React from 'react'
import '../App.css';

const WeeklyWeather = ({data}) => {
  return (
    <div className='weeklyWeather '>
        <h1>Weekly Weather :</h1>
        {data.map((item , index) => {
            const date = new Date(item.dt_txt);
            const formattedDate = date.toLocaleDateString("en-US" , {
                weekday : "short",
                day : "numeric" ,
                month : "short"

            });
        

        return(
            <div key={index}>
                <h3>{formattedDate}</h3>
                <p>{item.main.temp}°C</p>

            </div>
        );
    })}
       
    </div>
  );

}

export default WeeklyWeather