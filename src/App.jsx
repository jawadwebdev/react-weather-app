import cloudsImg from './assets/perfect-day.svg';
import tempImg from './assets/temp.svg';
import pressureImg from './assets/pressure.svg';
import humidityImg from './assets/humidity.svg';
import windImg from './assets/wind.svg';
import { useState } from "react"
const App =()=> {
  const [city, setCity] = useState('')
  const [state, setState] = useState('query')
  const API_KEY = 'be01c6ef8a75bee2d9b28f13fee5772a'
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
  const [cityName, setCityName] = useState('')
  const [windSpeed, setWindSpeed] = useState('')
  const [description, setDescription] = useState('')
  const [temp, setTemp] = useState('')
  const [humidity, setHumidity] = useState('')
  const [pressure, setPressure] = useState('')
  const [sunrise, setSunrise] = useState('')
  const [sunset, setSunset] = useState('')
  const [nextEvent, setNextEvent] = useState('')
  const [nextTime, setNextTime] = useState('')
  const [iconCode, setIconCode] = useState('')
  
  const formatTime = (unixSeconds) =>
  new Date(unixSeconds * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const getEvent = () => {
    const now = Math.floor(Date.now() / 1000);
    if (now < sunrise) {
  setNextEvent("Sunrise");
  setNextTime(formatTime(sunrise));
} else if (now < sunset) {
  setNextEvent("Sunset");
  setNextTime(formatTime(sunset));
} else {
  // Past today's sunset — next is tomorrow's sunrise (approx +86400s if you don't fetch tomorrow's data)
  setNextEvent("Sunrise");
  setNextTime(formatTime((sunrise + 86400)));
}
  }
  const getIcon = () => {
    const iconUrl = iconCode
  ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
  : null;
  return iconUrl;

  }
  const getCityWeather = async () => {
    setState('result')
    let results = await fetch(apiUrl)
    let data = await results.json()
    setCityName(data.name)
    setWindSpeed(data.wind.speed)
    setDescription(data.weather[0].description)
    setTemp(Math.floor(data.main.temp -273))
    setHumidity(data.main.humidity)
    setPressure(data.main.pressure)
    setSunrise(data.sys.sunrise)
    setSunset(data.sys.sunset)
    getEvent()
    setIconCode(data?.weather?.[0]?.icon)
    

    console.log(data)
  }
  return (
    <div className="weather-app flex flex-col items-center ">
      <div className="weather-box bg-yellow-100 p-10 rounded-xl mt-50 flex flex-col items-center gap-5 shadow-2xl">

        <p className="font-bold text-2xl">React Weather App</p>
        {state === 'query' ? (<><img src={cloudsImg} alt="clouds" className="w-40 mb-5"/>
        <p className="font-bold">Find weather of your city</p>
        <div className="search-box border-1">
          <input placeholder="City"type="text" name="weather-query" id="weather-query" className="px-1 focus:outline-none" onChange={e => setCity(e.target.value)}/>
          <button className="bg-black  text-white px-2 py-1 cursor-pointer" onClick={getCityWeather}>Search</button>
        </div></>) : (<>
        <div className="main-info flex gap-8">
          <p className="mt-5"><span className="text-3xl">{temp}</span> | {description}</p>
        <img
      src={getIcon()}
      alt={description}
      width={64}
      height={64}
    />
        </div>

        <h2 className="text-2xl font-bold">{cityName}</h2>
          <p  className="mr-auto font-bold">Weather info</p>
        <div className="weather-info grid grid-cols-2">
          <div className="sunset flex gap-2">
            <img src={tempImg} alt="sunset time" className="w-8"/>
            <p><span>{nextTime}</span><br />
            <span>{nextEvent}</span></p>
          </div>
          <div className="humidity flex gap-2">
            <img src={humidityImg} alt="humidity" className="w-8"/>
            <p><span>{humidity}</span><br />
            <span>Humidity</span></p>
          </div>
          <div className="wind flex gap-2">
            <img src={windImg} alt="wind" className="w-8"/>
            <p><span>{windSpeed}</span><br />
            <span>Wind</span></p>
          </div>
          <div className="pressure flex gap-2">
            <img src={pressureImg} alt="pressure" className="w-8"/>
            <p>
              <span>{pressure}</span><br />
            <span>Pressure</span>
            </p>
          </div>
        </div>
        <button className="border-2 border-black rounded-2xl p-4 hover:bg-black hover:text-white cursor-pointer" onClick={() => {
          setState('query')
        }}>Search again</button>
        </>)}

      </div>
    </div>
  )
}


export default App