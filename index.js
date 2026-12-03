function hitungLuas(r){
    if(r % 7 === 0){
        phi = 22/7
    } else (
        phi = 3.14
    )
    return phi*r*r
}
console.log(hitungLuas(7))

function hitungKeliling(r){
    if(r % 7 === 0){
        phi = 22/7
    } else (
        phi = 3.14
    )
    return 2*phi*r
}
console.log(hitungKeliling(5))
