let inputvalue = document.getElementById("userInputvalue");
console.log(inputvalue);

let status = document.getElementById("statusid");
console.log(status1);

function check(){
   if (inputvalue.value =="") {
    alert("please enter a number");
   }else}
    let uservalue = parseInt(inputvalue.value);
    if(uservalue===randomnumber){
     status1.textContent="status: you re are the winner";
    }else if(uservalue>randomnumber){
        status.textContent="status: your number is large";
    }else if(uservalue<randomnumber){
        status.textContent="status: your number is low";
    }