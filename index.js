const lingkaran = {
    r : 49,
    phi : 0,
    pi : function(){
        if(this.r % 7 === 0){
            this.phi = 22/7
        } else (
            this.phi = 3.14
        )
        return this.phi
    },
    keliling : function(){
        this.pi()
        return 2*this.phi*this.r
    },
    luas : function(){
        this.pi()
        return this.phi*this.r*this.r
    },
    tampilkan : function(){
        console.log(this.keliling(), this.luas())
    }
}
lingkaran.r = 7
lingkaran.tampilkan()
lingkaran.r = 10
lingkaran.tampilkan()
lingkaran.r = 15
lingkaran.tampilkan()