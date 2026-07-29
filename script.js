// CALCULATOR PROGRAM

const display = document.getElementById("display");

function append_display(input){
    display.value += input;
}

function clear_display(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}