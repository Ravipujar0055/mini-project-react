import './SearchBox.css';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
export default function SerachBox({updateinfo}){
    const [city,setcity]=useState("");
    const [error,seterror]=useState(false);
    const api_url="https://api.openweathermap.org/data/2.5/weather"
    const api_key="789cca381c08f0f8cfc0f21628f47f8b";
    let getweather=async()=>{
        try{
        let response=await fetch(`${api_url}?q=${city}&appid=${api_key}&units=metric`);
        let jsonresponse=await response.json();
        console.log(jsonresponse);
        let res={
            city:jsonresponse.name,
            temp:jsonresponse.main.temp,
            temp_min:jsonresponse.main.temp_min,
            temp_max:jsonresponse.main.temp_max,
            humidity:jsonresponse.main.humidity,
            feelsLike:jsonresponse.main.feels_like,
            weather:jsonresponse.weather[0].description,
        }
        console.log(res);
        return res;
        }catch(err){
            throw err;
        }
    }
    let handlecity=(event)=>{
        setcity(event.target.value);
    }
    let handlesubmit=async (event)=>{
        try {
        event.preventDefault();
        console.log(city);
        setcity("");
        let newinfo=await getweather();
        updateinfo(newinfo)
        seterror(false);
        } catch (error) {
            seterror(true);
        }
    }
    return(
    <>
    <div className='SearchBox'>
        <form onSubmit={handlesubmit}>
            <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handlecity}/>
            <br></br><br></br>
            <Button variant="contained" type='submit' style={{marginBottom:20}}>Search</Button>
            {error && <p style={{color:"red"}}>No Such Place Exist In Our API</p>}
        </form>
    </div>

    </>
    )
}