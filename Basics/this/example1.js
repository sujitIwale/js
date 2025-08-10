const obj = {
    f:function() {
        console.log(this)

        const fun = () => {
            console.log(this)
        }

        fun()
    }
}

obj.f()
const ff = obj.f
ff()


// example 2
let b = 33

setTimeout(function() {
    const b = "haha"

    const obj = {
        b: 'no',
        meth:function() {
            console.log(this,this.b)
        }
    }

    console.log(obj.meth())
    console.log(obj.meth.call(this))
},1000)

// example 3
let a = 33
// var a = 33

setTimeout(() => {
    const a = "haha"

    const obj = {
        a: 'no',
        meth:function() {
            console.log(this,this.a)
        }
    }

    console.log(obj.meth())
    console.log(obj.meth.call(this)) 
},1000)