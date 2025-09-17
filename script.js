

setInterval(clock, 1000);
function clock(){
    const now = new Date();
    // z "now" wyciągamy dane takie jak day, hours, itp dzięki funkcjom takimi jak np. getDay()
    const day = now.getDate(); // returns a number representing the day of the week, starting with 0 for Sunday
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const year = now.getFullYear();
    const month = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const month_number = now.getMonth();
    console.log(year, month[month_number], day, hours, minutes, seconds);
    console.log(now);
   let zero = "";
   let zero1 = "";
   let zero2 = "";
   let zero3 = "";
   let zero4 = "";
   if(month<10){
    zero = "0";
   }
   if(day<10){
    zero1 = "0";
   }
   if(hours<10){
    zero2 = "0";
   }
   if(minutes<10){
    zero3 = "0";
   }
   if(seconds<10){
    zero4 = "0";
   }
    console.log(zero,zero1,zero2,zero3,zero4);
    document.getElementById("wynik").innerHTML = year +'-' +  zero + month[month_number] +'-' +  zero1 + day+ '-'  + zero2 + hours + '-' + zero3 +minutes + '-' + zero4 + seconds;
}
// dodac trzcionkę, pojawia się na początku, usunąc opoznienie, CSS