const button = document.getElementById("btn");
const API_KEY = "c1bc80c17b57fa2a572620423ccde92a";  // Your new API key
button.addEventListener("click", async () => {
    const city = document.getElementById("city").value;
    if (!city) {
        alert("Please enter a city name");
        return; }
    button.disabled = true;
    button.innerText = "Loading...";
    const url ='https://api.openweathermap.org/data/2.5/weather?q=Karachi,PK&appid=YOUR_NEW_KEY&units=metric';
    console.log("Fetching URL:", url);  // Debug: Check the constructed URL
    try {
        const response = await fetch(url);
        console.log("Response status:", response.status);  // Debug: HTTP status code
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);}
        const data = await response.json();
        console.log("API Response:", data);  // Debug: Full response data
        if (data.cod !== 200) {
            alert(`API Error: ${data.message} (Code: ${data.cod})`);
            return;
        }
        document.getElementById("temperature").innerText = `Temperature: ${data.main.temp} °C`;
        document.getElementById("description").innerText = `Weather: ${data.weather[0].description}`;
        document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `Wind Speed: ${data.wind.speed} m/s`;
    } catch (error) {
        console.error("Error:", error);  // Debug: Log the full error
        alert("Failed to fetch weather data. Check console for details or try again.");
    } finally {
        // Re-enable button
        button.disabled = false;
        button.innerText = "Get Weather";
    }
});