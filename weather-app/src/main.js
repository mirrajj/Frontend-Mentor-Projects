import './style.css'

const btn = document.querySelector('.button')
const toggle = document.querySelector('.toggle')
const units = document.querySelectorAll('.toggle p')
const forecast = document.querySelector('.forecast')
const temperature = document.querySelectorAll('input[name = temperature]')
const windSpeed = document.querySelectorAll('input[name = wind-speed]')
const precipitation = document.querySelectorAll('input[name=precipitation]')
const form = document.querySelector('.search')
const main = document.querySelector('body')

let UrlParams = {
  temperature_unit : 'celcius',
  wind_speed_unit : 'kmh',
  precipitation_unit: 'mm'
}

let URL = `https://api.open-meteo.com/v1/forecast?latitude=52.520001&longitude=13.410001&daily=relative_humidity_2m_mean,wind_speed_10m_mean,precipitation_probability_max,weather_code,apparent_temperature_max,apparent_temperature_min&hourly=weather_code,temperature_2m`
let weatherData
let dateNum
let error
let current
let today = new Date(Date.now()).toISOString().split(':')[0] += ':00'
let day


function mapDays(num) {
  switch (num){
    case 1:
      return "Mon"
    case 2:
      return 'Tue'
    case 3: 
      return 'Wed'
    case 4:
      return 'Thu'
    case 5:
      return 'Fri'
    case 6: 
      return 'Sat'
    case 7:
      return 'Sun'
    case 0:
      return 'Sun'
    default:
      return "Number does not match any day"
  }
}

function changeDay (arg) {
  const foundDay = weatherData.hourly.time.findIndex(time => (new Date(time).getDay()) ===(parseInt(arg)))
  setLoading(dateNum,foundDay,'loaded')
  // console.log(dateNum,foundDay)
}

const weekDays = [
  {
    number : 1,
    val : 'Monday'
  },
  {
    number : 2,
    val : 'Tuesday'
  },
  {
    number : 3,
    val : 'Wednesday'
  },
  {
    number : 4,
    val : 'Thursday'
  },
  {
    number : 5,
    val : 'Friday'
  },
  {
    number : 6,
    val : 'Saturday'
  },
  {
    number : 7,
    val : 'Sunday'
  },
]

function formatTime(str){
  let hour = parseInt(str) % 12

  const result = (parseInt(str) >= 12) ? hour.toString().concat(' PM') : hour.toString().concat(' AM')
  return result
}

const icons = {
  drizzle: '/assets/images/icon-drizzle.webp',
  fog : '/assets/images/icon-fog.webp',
  overcast : '/assets/images/icon-overcast.webp',
  partly_cloudy : '/assets/images/icon-partly-cloudy.webp',
  rain : '/assets/images/icon-rain.webp',
  snow : '/assets/images/icon-snow.webp',
  storm : '/assets/images/icon-storm.webp',
  sunny : '/assets/images/icon-sunny.webp',
}

const map = new Map()
map.set(0, icons.sunny)
map.set(1, icons.partly_cloudy)
map.set(2, icons.partly_cloudy)
map.set(3, icons.overcast)
map.set(45, icons.fog)
map.set(48, icons.fog)
map.set(51, icons.drizzle)
map.set(53, icons.drizzle)
map.set(55, icons.drizzle)
map.set(61, icons.rain)
map.set(63, icons.rain)
map.set(65, icons.rain)
map.set(71, icons.snow)
map.set(73, icons.snow)
map.set(75, icons.snow)
map.set(95, icons.storm)
map.set(96, icons.storm)
map.set(99, icons.storm)

// console.log(map.get(0))


// console.log(mapDays(4))


function setLoading(num,idx,type) {

    let loading = `
  <div class="forecast__current flex">
      <div class=" flex current-card flex-center">
        loading...
      </div>
   <ul class="current-list flex">
     <li class='list-item'>
      <p>Feels like</p>
      <p>_</p>
     </li>
     <li class='list-item'>
        <p>Humidity</p>
      <p>_</p>
     </li>
     <li class='list-item'>
        <p>Wind</p>
      <p>_</p>
     </li>
     <li class='list-item'>
     <p>Precipitation</p>
      <p>_</p>
     </li>
   </ul>
   <div class="forecast__daily">
   <p>Daily Forecast</p>
     <ul class='flex days-list'>
     ${Array.from({length: 7}).map(item => `<li class='list-item'> </li>`).join('')}
     </ul>
     </div>
  </div>


    <div class="forecast__hourly flex">
    <ul class='flex days-list'>
    <li class='flex space-btn' style="width: 100%; ">
    <p>Hourly Forecast </p>
      <div class='flex flex-center' style='background: var(--clr-neutral-300); border-radius: 10px; padding: var(--size-100); align-self:start'>
      <div><img src='assets/images/icon-dropdown.svg' style='width: 10px'/></div>
      <p>-</p>
      </div>
      </li>
      ${Array.from({length: 7}).map(item => `<li class='list-item'> </li>`).join('')}
    </ul>
  </div>`

  let loaded = `
  <div class="forecast__current active flex">
      <div class="current-card text-center">
        <div>
          <h3 class='text-secondary-heading'>${form.querySelector('input')?.value || 'Berlin, Germany'}</h3>
          <p>${new Date(weatherData?.daily.time[0]).toDateString()}</p>
        </div>
        
        <div class='flex' style= "justify-content: space-around">
        <img src=${map.get(weatherData?.daily.weather_code[current])} alt="current weather image"/>
        <p class="temperature-now">${weatherData?.daily.apparent_temperature_max[0]}</p>
        </div>
      </div>
    
   <ul class="current-list flex">
     <li class='list-item'>
       <p>Feels like</p>
       <p style="font-size : var(--fs-600); margin-top: var(--size-100)">${weatherData?.daily.apparent_temperature_max[0]}${weatherData?.daily_units.apparent_temperature_min}</p>
     </li>
     <li class='list-item'>
        <p>Humidity</p>
        <p style="font-size : var(--fs-600); margin-top: var(--size-100)">${weatherData?.daily.relative_humidity_2m_mean[0]}${weatherData?.daily_units.relative_humidity_2m_mean}</p>
     </li>
     <li class='list-item'>
        <p>Wind</p>
        <p style="font-size : var(--fs-600); margin-top: var(--size-100)">${weatherData?.daily.wind_speed_10m_mean[0]} ${weatherData?.daily_units.wind_speed_10m_mean}</p>
     </li>
     <li class='list-item'>
      <p>Precipitation</p>
      <p style="font-size : var(--fs-600); margin-top: var(--size-100)">${weatherData?.daily.precipitation_probability_max[0]}</p>
     </li>
   </ul>
        <div class="forecast__daily">
          <p style="margin-bottom: var(--size-100)">Daily Forecast</p>
          
          <ul class='flex days-list'>
          ${Array.from({length: 7}).map((item,index) => `<li class='list-item flex flex-col'>
            <p class='self-center'>${mapDays((num + index)%7)}</p>
            <div class='self-center'>
              <img src=${map.get(weatherData?.daily.weather_code[index])} alt='current weather img'/>
            </div>
            <div class='flex space-btn'>
                <p>${weatherData?.daily.apparent_temperature_min[index]}</p>
                <p>${weatherData?.daily.apparent_temperature_max[index]}</p>
            </div>
          </li>`).join('')}
      
          </ul>
          </div>
   </div>


    <div class="forecast__hourly flex">
    <ul class='flex days-list'>
    <li class='flex space-btn' style='position: relative; width: 100%; align-items: center;'>Hourly Forecast ... 
    <button class='button days_btn'>${day || 'Tuesday'}<span><img src='assets/images/icon-dropdown.svg'  style='display : inline'/></span></button>
      <ul class='days'>
       ${weekDays.map((day,idx) => `<li  class='day' id='${day.number}'>${weekDays[idx].val}</li>`).join('')}
      </ul>
     </li>

      ${Array.from({length: 8}).map((item,index) => `<li class='list-item flex'>
          <div class='flex flex-center'> <img src=${map.get(weatherData?.hourly.weather_code[idx + index])} alt='hourly image'/>
          <p class=''>${formatTime(weatherData?.hourly.time[idx + index]?.split('T')[1].split(':')[0])}</p>
          </div>
          <p>${weatherData?.hourly.temperature_2m[idx + index]}</p>
        </li>`).join('')}
    </ul>
  </div>`

  let error = `
  <div class='flex flex-col flex-center' style='width :100%'>
    <p><img src='/assets/images/icon-error.svg'/></p>
    <h1 class='text-primary-heading'>Something went wrong</h1>
    <p>We couldn't connect to the server (API  error). Please try again in a few moment</p>
    <button class='button flex' style='gap : var(--size-100)'><img src='/assets/images/icon-retry.svg' /> Retry</button>
  </div>
  `
  switch(type){
    case 'loading':
      forecast.innerHTML = loading
      return
    case 'error':
      forecast.innerHTML = error
      return
    case 'loaded':
      forecast.innerHTML = loaded
     return
    default:
      forecast.innerHMTL = error
  }
  console.log('end of switch statement')


}

function getCurrentDay (dateData) {
  const day = new Date(dateData).getDay()
 return day
}

async function fetchData() {
  let todayIdx
  try {
    setLoading(0,0,"loading")

    setTimeout(async() => {
      try{
      let loadingStatus = 'loaded'
      const data = await fetch(URL)
      // console.log(data)https://open-meteo.com/en/docs?hourly=apparent_temperature,weather_code&daily=apparent_temperature_max,apparent_temperature_min,weather_code&current=temperature_2m,precipitation,wind_speed_10m,relative_humidity_2m,is_day,weather_code,snowfall
      weatherData = await data.json()
      const now = new Date(Date.now()).toISOString().split('T')[0]
      current = weatherData.daily.time.findIndex(time => time === now)
      console.log(weatherData)  
      todayIdx  = weatherData.hourly.time.findIndex(time => time === today)
      console.log(todayIdx)
      dateNum = getCurrentDay(weatherData.daily.time[0])
      setLoading(dateNum,todayIdx,loadingStatus)
      return true
      }catch(err){
        console.log(err)
        console.log("there was an error")
        setLoading(dateNum,todayIdx,"error")
      }
    },1000)
  } catch (err) {
    console.log("there was an error")
    return false
  }
}

const response = fetchData()
if (response == false) {
  console.log("error occurred")
} else {
  console.log('successful')
}

function toggleClass() {
  toggle.classList.toggle('hidden')
}

async function handleSubmit(e) {
  e.preventDefault()
  const city = form.querySelector('input').value
  try{
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`)
    const data = await response.json()
    console.log(data)
      UrlParams.longitude = data.results[0].longitude
      UrlParams.latitude = data.results[0].latitude
    
      URL = `https://api.open-meteo.com/v1/forecast?latitude=${UrlParams.latitude || 52.520001}&longitude=${UrlParams.longitude || 13.410001}&daily=relative_humidity_2m_mean,wind_speed_10m_mean,precipitation_probability_max,weather_code,apparent_temperature_max,apparent_temperature_min&hourly=weather_code,temperature_2m${UrlParams.temperature_unit === 'fahrenheit' ?  '&temperature_unit=fahrenheit' : ''}${UrlParams.precipitation_unit === 'inch' ?  '&precipitation_unit=inch' : ''}${UrlParams.wind_speed_unit === 'mph' ?  '&wind_speed_unit=mph' : ''}`
      fetchData()

  }catch(err){
    console.log(err)
    fetchData()
  }
}

form.addEventListener('submit',handleSubmit)

temperature.forEach(input => input.addEventListener('change', (e) => {
  UrlParams.temperature_unit = e.target.id
  URL = `https://api.open-meteo.com/v1/forecast?latitude=52.520001&longitude=13.410001&daily=relative_humidity_2m_mean,wind_speed_10m_mean,precipitation_probability_max,weather_code,apparent_temperature_max,apparent_temperature_min&hourly=weather_code,temperature_2m${UrlParams.temperature_unit === 'fahrenheit' ?  '&temperature_unit=fahrenheit' : ''}${UrlParams.precipitation_unit === 'inch' ?  '&precipitation_unit=inch' : ''}${UrlParams.wind_speed_unit === 'mph' ?  '&wind_speed_unit=mph' : ''}`
  // console.log(URL)

  fetchData()
}))
windSpeed.forEach(input => input.addEventListener('change', (e) => {
  UrlParams.wind_speed_unit = e.target.id
    URL = `https://api.open-meteo.com/v1/forecast?latitude=52.520001&longitude=13.410001&daily=relative_humidity_2m_mean,wind_speed_10m_mean,precipitation_probability_max,weather_code,apparent_temperature_max,apparent_temperature_min&hourly=weather_code,temperature_2m${UrlParams.temperature_unit === 'fahrenheit' ?  '&temperature_unit=fahrenheit' : ''}${UrlParams.precipitation_unit === 'inch' ?  '&precipitation_unit=inch' : ''}${UrlParams.wind_speed_unit === 'mph' ?  '&wind_speed_unit=mph' : ''}`
  // console.log(URL)

  fetchData()
}))
precipitation.forEach(input => input.addEventListener('change', (e) => {
  UrlParams.precipitation_unit = e.target.id
  URL = `https://api.open-meteo.com/v1/forecast?latitude=52.520001&longitude=13.410001&daily=relative_humidity_2m_mean,wind_speed_10m_mean,precipitation_probability_max,weather_code,apparent_temperature_max,apparent_temperature_min&hourly=weather_code,temperature_2m${UrlParams.temperature_unit === 'fahrenheit' ?  '&temperature_unit=fahrenheit' : ''}${UrlParams.precipitation_unit === 'inch' ?  '&precipitation_unit=inch' : ''}${UrlParams.wind_speed_unit === 'mph' ?  '&wind_speed_unit=mph' : ''}`
    // console.log(URL)

  fetchData()
}))



btn.addEventListener('click', toggleClass)

forecast.addEventListener('click', (e) =>{


if(e.target.classList.contains('button')){
  forecast.querySelector('.days').classList.toggle('active')
}

if(e.target.classList.contains('day')){
 day = e.target.innerText
  changeDay(e.target.id)
}

 })


