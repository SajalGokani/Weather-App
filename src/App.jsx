// import the CSS file, the weatherDisplay component, the SearchBar component and the static locations.json file
import './App.css'
import WeatherDisplay from './components/WeatherDisplay/WeatherDisplay.jsx'
import SearchBar from './components/SearchBar/SearchBar.jsx'
import locations from './locations.json'
import { useState } from 'react'

//The App will display the title, the search bar and passes the location data to the 
// weatherDisplay component. The component then handles looping over the array in the locations.json file
function App() {
  const [searchTerm, setSearchTerm]= useState('')
    const filteredLocations = locations.filter(loc =>
    loc.city.toLowerCase().includes(searchTerm.toLowerCase())
  )
  return (
    <div className="app">
      <h1 className ="title">Weather App</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <WeatherDisplay locations= {filteredLocations} />
    </div>
  )
}

export default App

