/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const btnConvert= document.getElementById("btn-convert")
let amountEl= document.getElementById("amount")
let lengthEl= document.getElementById("length")
let volumeEl = document.getElementById("volume")
let massEl = document.getElementById("mass")

const meterToFeet = 3.281
const literToGallon = 0.264
const kilogramToPound = 2.204
 
btnConvert.addEventListener("click", function(){
    let numberToConvert = amountEl.value
    lengthEl.textContent = `${numberToConvert} meters = ${(numberToConvert * meterToFeet).toFixed(2)} feet | ${numberToConvert} feet = ${(numberToConvert / meterToFeet).toFixed(2)} meters `
    
    volumeEl.textContent = `${numberToConvert} liters = ${(numberToConvert * literToGallon).toFixed(2)} gallons | ${numberToConvert} gallons =${(numberToConvert / literToGallon).toFixed(2)} liters `
        
    massEl.textContent = `${numberToConvert} kilograms = ${(numberToConvert * kilogramToPound).toFixed(2)} pounds | ${numberToConvert} pounds = ${(numberToConvert / kilogramToPound).toFixed(2)} kilograms `        
})