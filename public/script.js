let map = L.map('map').setView([13.0827,80.2707],13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
}).addTo(map);

let userMarker;
let busMarker;

let oldDistance = null;

navigator.geolocation.getCurrentPosition((position)=>{

let userLat = position.coords.latitude;
let userLng = position.coords.longitude;

userMarker = L.marker([userLat,userLng]).addTo(map)
.bindPopup("Your Location");

map.setView([userLat,userLng],13);

setInterval(()=>{

fetch("/bus-location")
.then(res=>res.json())
.then(data=>{

if(!data.lat) return;

if(busMarker){
map.removeLayer(busMarker);
}

busMarker = L.marker([data.lat,data.lng]).addTo(map)
.bindPopup("Bus Location");

let distance = getDistance(userLat,userLng,data.lat,data.lng);

document.getElementById("status").innerHTML =
"Distance: "+distance.toFixed(2)+" km";

if(oldDistance){

if(distance < oldDistance){
document.getElementById("status").innerHTML +=
"<br>Bus moving towards you";
}
else{
document.getElementById("status").innerHTML +=
"<br>Bus moving away";
}

}

oldDistance = distance;

});

},5000);

});

function getDistance(lat1,lon1,lat2,lon2){

const R = 6371;

let dLat = (lat2-lat1) * Math.PI/180;
let dLon = (lon2-lon1) * Math.PI/180;

let a =
Math.sin(dLat/2)*Math.sin(dLat/2)+
Math.cos(lat1*Math.PI/180)*
Math.cos(lat2*Math.PI/180)*
Math.sin(dLon/2)*Math.sin(dLon/2);

let c = 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));

return R*c;

}