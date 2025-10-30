let HR =document.querySelector('#hr');
let SC =document.querySelector('#sc');
let MIN =document.querySelector('#min');

setInterval(()=>{

let day = new Date();
let hh = day.getHours() * 30;
let mm = day.getMinutes() * 6;
let sec = day.getSeconds() * 6;



HR.style.transform = `rotateZ(${hh+(mm/12)}deg`;
MIN.style.transform = `rotateZ(${mm}deg)`;
SC.style.transform = `rotateZ(${sec}deg)`;

}) 