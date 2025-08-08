import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import UmbrellaIcon from '@mui/icons-material/Umbrella';

export default function WeatherInfo({info}){
    const imgurl="https://images.unsplash.com/photo-1528402520525-05f8b9608a6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJhaW55fGVufDB8fDB8fHww"
    let hot_url="https://images.unsplash.com/photo-1507029826933-dcd9eb2a2ca5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwc2Vhc29ufGVufDB8fDB8fHww";
    let cold_url="https://images.unsplash.com/photo-1516384315388-90f7b1d0302c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHNlYXNvbnxlbnwwfHwwfHx8MA%3D%3D";
    let rain_url="https://images.unsplash.com/photo-1610741083757-1ae88e1a17f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFpbnklMjBzZWFzb258ZW58MHx8MHx8fDA%3D";
    return(
        <div>
    <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          component="img"
          height="140"
          image={info.humidity>80?rain_url:info.temp>15?hot_url:cold_url}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">{info.city}
            {info.humidity>80?<UmbrellaIcon/>:info.temp>15?<SunnyIcon/>:<AcUnitIcon/>}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <p>Temperature:{info.temp}&deg;</p>
            <p>Humidity:{info.humidity}</p>
            <p>Min Temperature:{info.temp_min}&deg;</p>
            <p>Max Temperature:{info.temp_max}&deg;</p>
            <p>Weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;</p>
          </Typography>
        </CardContent>
    </Card>
        </div>
    )
}