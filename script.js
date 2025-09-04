const display=document.getElementById("display");
let isError=false;

function appendToDisplay(input){
  if(isError){
    display.value=""
    isError=false
  }
  display.value+=input;
}

function calculate(){
  try{
    let result=eval(display.value);
    if(result.toString().length>8){
      display.value=result.toExponential(8)
    }
    else{
      display.value=result
    }

  }
  catch(error){
    display.value="Error";
    isError=true;

  }
}
function allClearDisplay(){
  display.value=""
  isError=false
}
function clearDisplay(){
  display.value=display.value.slice(0,-1)
}

function toggleSign() {
  if(display.value.startsWith("-")){
    display.value=display.value.substring(1)
  }
  else if(display.value !==""){
    display.value= "-" + display.value
  }
}
function percentage() {
  const value = display.value;
  const match = value.match(/(.+?)([+\-*/])(\d+(\.\d+)?)$/);

  if (match) {
    const base = parseFloat(match[1]);
    const operator = match[2];
    const percent = parseFloat(match[3]);

    const percentageValue = (base * percent) / 100;
    display.value = `${base}${operator}${percentageValue}`;
  } 
  else if (!isNaN(parseFloat(value))) {
    display.value = parseFloat(value) / 100;
  }
}




