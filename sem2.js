let inputBox= document.querySelector('#inputBox')
let resetBtn=document.querySelector('#resetBtn')
let decBtn=document.querySelector('#decBtn')
let incBtn=document.querySelector('#incBtn')

let displayValue=0;

decBtn.addEventListener('click',()=>{
    displayValue = displayValue-1;
    inputBox.value = displayValue
    console.log(displayValue)
})

resetBtn.addEventListener('click',function(){
    displayValue=0;
    inputBox.value = displayValue
    console.log(displayValue)
})

incBtn.addEventListener('click',()=>{
    displayValue = displayValue + 1
    inputBox.value= displayValue
    console.log(displayValue)
})