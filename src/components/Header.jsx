import React from 'react'
import '../App.css'

const Header = ({setCity , searchWeather}) => {
  return (
    <div className='searchCity'>
      <input type="text" 
      
      placeholder='search city name'
      onChange={(e) => setCity(e.target.value)}/>
      <button onClick={searchWeather}>Search</button>
    </div>
    
    
  )
}

export default Header

    