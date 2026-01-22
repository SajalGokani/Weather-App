// WeatherDisplay component, loop through the array using .map. 
// Since there is no id use index to track each location as unique
function WeatherDisplay({ locations }) {
  return (
    <div>
      {locations.map((loc, index) => (
        <div key={index} className="weather-display">
          <h2 className="city">{loc.city}</h2>
          <p className="weather-info">Temperature: {loc.temperature}</p>
          <p className="weather-info">Condition: {loc.weather}</p>
    </div>
      ))}
    </div>
  );
}
//export the component to use in App.jsx
export default WeatherDisplay;
