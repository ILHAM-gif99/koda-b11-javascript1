function calculate(r, callback){
    let phi = 0
    if(r % 7 === 0){
        phi = 22/7
    }else{
        phi = 3.14
    }
    console.log(callback(r, phi))
}

function circleArea(r, phi){
    const area = phi*r*r
    return area
}

function circleCircumference(r, phi){
    const circum = 2*phi*r
    return circum
}

calculate(10, circleArea)
calculate(7, circleCircumference)