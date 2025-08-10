const outer = () => {
    let a = 33

    const inner1 = () => {
        console.log(a)
        a++
    }

    const inner2 = () => {
        console.log(a)
    }

    return {inner1,inner2}
}

const {inner1,inner2} = outer()

inner1()
inner2()


// example 2
function f() {
    let a = b = 10

    console.log(a,b) // 10 10
}

f()
console.log(b) // 10