function calculateArea(r){
    if(r % 7 === 0){
        phi = 22/7
    } else (
        phi = 3.14
    )
    return phi*r*r
}
console.log(calculateArea(7))

function calculateCircumference(r){
    if(r % 7 === 0){
        phi = 22/7
    } else (
        phi = 3.14
    )
    return 2*phi*r
}
console.log(calculateCircumference(5))