import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";

export default function InfoBox({info}) {
    
    const INIT_URL = "https://images.unsplash.com/photo-1561473880-3b8b12de0a71?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    const COLD_URL = "https://images.unsplash.com/photo-1519944159858-806d435dc86b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    const HOT_URL = "https://plus.unsplash.com/premium_photo-1689298477277-7e488d5ecc10?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    const RAIN_URL = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    return (
      <div className='InfoBox'>
        <h1>Weather Info- {info.weather}</h1>
        <div className='cardContainer'>
          <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp>15 ? HOT_URL : COLD_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
          info.humidity > 80
          ? <ThunderstormIcon/> 
          : info.temp>15 
          ? <SunnyIcon/> 
          : <AcUnitIcon/> 
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"div"}>
          <p><b>Temperature</b> = {info.temp}&deg;C</p>
          <p><b>Humidity</b> = {info.humidity}</p>
          <p><b>Min Temp</b> = {info.tempMin}&deg;C</p>
          <p><b>Min Temp</b> = {info.tempMax}&deg;C</p>
          <p>The weather can be described as <b>{info.weather}</b> and feels like <b>{info.feelslike}&deg;C</b> </p>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
       </Card>
        </div>
      </div>
    );
 
}