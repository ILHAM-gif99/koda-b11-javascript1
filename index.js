const circle = {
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
    circumference : function(){
        this.pi()
        return 2*this.phi*this.r
    },
    area : function(){
        this.pi()
        return this.phi*this.r*this.r
    },
    show : function(){
        console.log(this.circumference(), this.area())
    }
}
circle.r = 7
circle.show()
circle.r = 10
circle.show()
circle.r = 15
circle.show()