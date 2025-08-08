import { useState } from 'react'
import SerachBox from './SearchBox'
import WeatherInfo from './WeatherInfo'
export default function WeatherApp(){
    const [weatherinfo,setweatherinfo]=useState({
        city:"WnaderLand",
        feelsLike: 29.27,
        humidity: 74,
        temp: 27.04,
        temp_max: 27.04,
        temp_min: 27.04,
        weather: "overcast clouds"
    })
    let updateinfo=(newinfo)=>{
        setweatherinfo(newinfo);
    }
    return(
        <div>
            <h2>Weather Web By Ravi Here!</h2>
            <SerachBox updateinfo={updateinfo}/>
            <WeatherInfo info={weatherinfo}/>
        </div>
    )
}