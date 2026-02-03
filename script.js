function getLocation(){
    const loc = document.getElementById("loc");

    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
            loc.innerHTML = `
                <span>Latitude:</span> ${pos.coords.latitude}<br>
                <span>Longitude:</span> ${pos.coords.longitude}
            `;
            loc.classList.add("show");
        },
    );
    }
}
