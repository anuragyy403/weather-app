import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {

    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "8cebdfafc56f8cc19f464a6060dd5095"

    let getWeatherInfo = async() => {
        try {
            let response = await fetch(
            `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelslike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description
        };
        return result
        }catch(err) {
            throw err ;
        }

    }
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);

    const handleChange = (event) => {
        setCity(event.target.value);
    };

    const handleSubmit = async(event) => {
        try{
        event.preventDefault();
        console.log(city);
        setError(false);
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
        setCity("");
        } catch(err) {
            setError(true);
        }
        
    };


    return (
        <div className="SearchBox">

            <form onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />

                <br /><br />

                <Button variant="contained" type="submit">
                    Search
                </Button>

               {error && <p style={{color:"red"}}>No such place exist!</p>} 
            </form>

        </div>
    );
}