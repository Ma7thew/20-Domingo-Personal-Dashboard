let quote1 = "'Be yourself; everyone else is already taken.' ― Oscar Wilde'"
let quote2 = "'So many books, so little time.' ― Frank Zappa"
let quote3 = "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.” ― Albert Einstein"
let quote4 = "“A room without books is like a body without a soul.” ― Marcus Tullius Cicero"
let quote5 = "“You only live once, but if you do it right, once is enough.” ― Mae West"

function Gclick() {
 let bur = Math.random()*5;
 if (bur < 1) {
    document.getElementById("quote").innerHTML = quote1;

 } else if (bur <2 ) {
    document.getElementById("quote").innerHTML = quote2;
 }
 else if (bur <3 ) {
    document.getElementById("quote").innerHTML = quote3;
 }
 else if (bur <4 ) {
    document.getElementById("quote").innerHTML = quote4;
 }
 else if (bur <5 ) {
    document.getElementById("quote").innerHTML = quote5;
 }
}

function Mon() {
    document.getElementById('cloud').src ="img/cloudy sun.svg";
    document.getElementById('cold').innerHTML = 'Partly Sunny 2°C';
    document.getElementById('weather').innerHTML = 'Monday';
    document.getElementById('day1').style = 'background-color:rgb(75, 75, 75)';
    document.getElementById('day2').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day3').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day4').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day5').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day6').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day7').style = 'background-color:rgb(243,251,255)';
}

function Tue() {
    document.getElementById('cloud').src ="img/sun.svg";
    document.getElementById('cold').innerHTML = 'Sunny 2°C';
    document.getElementById('weather').innerHTML = 'Tuesday';
    document.getElementById('day2').style = 'background-color:rgb(75, 75, 75)';
    document.getElementById('day1').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day3').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day4').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day5').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day6').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day7').style = 'background-color:rgb(243,251,255)';
 
}

function Wed() {
    document.getElementById('cloud').src ="img/sun.svg";
    document.getElementById('cold').innerHTML = 'Sunny 5°C';
    document.getElementById('weather').innerHTML = 'Wednesday';
    document.getElementById('day3').style = 'background-color:rgb(75, 75, 75)';
    document.getElementById('day2').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day1').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day4').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day5').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day6').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day7').style = 'background-color:rgb(243,251,255)';
    
}

function Thu() {
    document.getElementById('cloud').src ="img/cloudy sun.svg";
    document.getElementById('cold').innerHTML = 'Partly Sunny 2°C';
    document.getElementById('weather').innerHTML = 'Thursday';
    document.getElementById('day4').style = 'background-color:rgb(75, 75, 75)';
    document.getElementById('day2').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day3').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day1').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day5').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day6').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day7').style = 'background-color:rgb(243,251,255)';
}

function Fri() {
    document.getElementById('cloud').src ="img/cloud.svg";
    document.getElementById('cold').innerHTML = 'Cloudy 0°C';
    document.getElementById('weather').innerHTML = 'Friday';
    document.getElementById('day5').style = 'background-color:rgb(75, 75, 75)';
    document.getElementById('day2').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day3').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day4').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day1').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day6').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day7').style = 'background-color:rgb(243,251,255)';
}

function Sat() {
    document.getElementById('cloud').src ="img/cloud.svg";
    document.getElementById('cold').innerHTML = 'Cloudy  -2°C';
    document.getElementById('weather').innerHTML = 'Saturday';
    document.getElementById('day6').style = 'background-color:rgb(75, 75, 75)';
    document.getElementById('day2').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day3').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day4').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day5').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day1').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day7').style = 'background-color:rgb(243,251,255)';
}

function Sun() {
    document.getElementById('cloud').src ="img/snow.svg";
    document.getElementById('cold').innerHTML = 'Snow -9°C';
    document.getElementById('weather').innerHTML = 'Sunday';
    document.getElementById('day7').style = 'background-color:rgb(75, 75, 75)';
        document.getElementById('day2').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day3').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day4').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day5').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day6').style = 'background-color:rgb(243,251,255)';
    document.getElementById('day1').style = 'background-color:rgb(243,251,255)';
}

function startTime() {
    let today = new Date();
    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();

document.getElementById('time').innerHTML = h + ':' + m + ':' + s;
}

startTime();
setInterval(startTime, 1000);
