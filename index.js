const lingkaran = {
    r : 49,
    keliling : function(){
        let phi 
        if(this.r % 7 === 0){
            phi = 22/7
        } else (
            phi = 3.14
        )
        return 2*phi*this.r
    },
    luas : function(){
        let phi 
        if(this.r % 7 === 0){
            phi = 22/7
        } else (
            phi = 3.14
        )
        return phi*this.r*this.r
    },
    tampilkan : function(){
        console.log(this.keliling(), this.luas())
    }
}
lingkaran.r = 10
lingkaran.tampilkan()