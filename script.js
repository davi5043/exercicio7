const valorD = 5.20
const valorE = 5.70
var valorR1 = 12.00
var total = valorD * valorR1 
var total2 = valorE * valorR1


console.log( "o valor 1 é:" , total.toLocaleString("en-US", {style: "currency", currency: "USD"}))
console.log( "o valor 2 é:" , total2.toLocaleString("en-GB", {style: "currency", currency: "EUR"}))