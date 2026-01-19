import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {
   const INIT_URL = "https://media.istockphoto.com/id/1052047454/photo/sandstorm.webp?a=1&b=1&s=612x612&w=0&k=20&c=r6xmOcV_R9yR-FITUf2crac7vMSNVeaUhX2hl-kBqpU="
   const HOT_URL="https://media.istockphoto.com/id/1410180885/photo/hot-temperature-thermometer-on-yellow-sky-with-sun-shining.webp?a=1&b=1&s=612x612&w=0&k=20&c=xl2DfXR4_lACudS2qklXPfwgO7iZm5I1thtjutwMGPk=";
   const COLD_URL="https://images.unsplash.com/photo-1641607745477-4e0b7b46b400?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29sZCUyMHdlYXRoZXIlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D";
   const RAIN_URL ="https://plus.unsplash.com/premium_photo-1675968513923-e07c6bbe0218?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHJhaW4lMjB3ZWF0aGVyJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D";



    return(
        <div className="InfoBox">
            <div className="info-card">
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80 
          ? RAIN_URL
          : (info.temp > 15) 
          ? HOT_URL 
          : COLD_URL
        }
        title="React Logo"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <div>Temperature = {info.temp}&deg;c</div>
         <div>Humidity = {info.humidity}</div>
         <div>TempMAX = {info.tempMax}&deg;c</div>
         <div>TempMIN= {info.tempMin}&deg;c</div>
         <div>Weather = {info.weather}</div>
         <div>weather feels like = {info.feels_like}</div>
        </Typography>
      </CardContent>
      
    </Card>
            </div>
        </div>
    );
    
}