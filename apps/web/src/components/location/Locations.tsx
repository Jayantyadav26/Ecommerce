import React, { useEffect, useState } from "react";

const Locations : React.FC =()=>{
    const [location, setLocation] = useState<string>("");

    useEffect(()=> {
        // fetch user location here and set it to state runs once when component mounts
        if(navigator.geolocation){
           navigator.geolocation.getCurrentPosition( (position) => {
                console.log(position);
                setLocation(`Lat: ${position.coords.latitude}, Lon: ${position.coords.longitude}`);
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                //fetch location name from coordinates using third party API
                fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`).then(response => response.json()).then(data => {
                    console.log(data);
                    setLocation(`${data.city}, ${data.countryName}, ${data.postcode}`);
                }).catch(error => {
                    console.error("Error fetching location name: ", error);
                    setLocation(`Lat: ${latitude}, Lon: ${longitude}`);
                });

                //using third party API to get location name from coordinates


           }, (error)=>{
                console.error("Error fetching location: ", error);
                setLocation("Unable to fetch location");
           });
        }
    },[])
    
    return(
        <div className="user-location">
            {location ? location : "Fetching user location..."}
        </div>
    )
} 

export default Locations;

