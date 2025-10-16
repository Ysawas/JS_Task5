let output = "";

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= i * 2; j++) {
    output += "*";
  }
  output += "<br>";
}

document.getElementById("stars").innerHTML = output;









/*
// another methode in the console
for (let i = 1; i <= 3; i++) {   // عدد الأسطر
  let line = "";                 // متغير لتجميع النجوم
  for (let j = 1; j <= i * 2; j++) { // عدد النجوم في كل سطر (يتضاعف كل مرة)
    line += "*";
  }
  console.log(line); // طباعة السطر في الـ console
}
*/
