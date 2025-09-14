function fetchLocations() {
    fetch('/get-locations')
        .then(response => response.json())
        .then(data => {
            const locationsDiv = document.getElementById('locations');
            locationsDiv.innerHTML = '';
            
            data.locations.forEach(location => {
                const locationElement = document.createElement('div');
                locationElement.textContent = `Latitude: ${location.latitude}, Longitude: ${location.longitude}`;
                locationsDiv.appendChild(locationElement);
            });
        })
        .catch(() => {
            const locationsDiv = document.getElementById('locations');
            locationsDiv.textContent = 'Error while fetching locations.';
        });
}

setInterval(fetchLocations, 5000); // Refresh every 5 seconds
