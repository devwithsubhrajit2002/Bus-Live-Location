function getLocation() {
    const status = document.getElementById('status');
    
    if (navigator.geolocation) {
        status.textContent = 'Getting location...';
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        status.textContent = 'Geolocation is not supported by this browser.';
    }
}

function success(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    
    fetch('/update-location', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ latitude, longitude })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            status.textContent = 'Location shared successfully!';
        } else {
            status.textContent = 'Failed to share location.';
        }
    })
    .catch(() => {
        status.textContent = 'Error while sharing location.';
    });
}

function error() {
    const status = document.getElementById('status');
    status.textContent = 'Unable to retrieve your location.';
}
