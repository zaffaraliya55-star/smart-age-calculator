 var dob = prompt("Enter your Date of Birth (YYYY-MM-DD)");

var birthDate = new Date(dob);
var today = new Date();

 var  years = today.getFullYear() - birthDate.getFullYear();
var months = today.getMonth() -birthDate.getMonth();
var difference  = today -birthDate;
var seconds =  difference / 1000;
var minutes = seconds / 60;
var hours = minutes / 60;
var days = hours / 24;
 var month = years * 12;
 console.log(seconds)
 console.log(minutes)
 console.log(hours)
 console.log(days)
console.log(month)
alert(
"Days: " + days +
"\nHours: " + hours +
"\nMinutes: " + minutes +
"\nSeconds: " + seconds+
"\n Years:"+ years
);