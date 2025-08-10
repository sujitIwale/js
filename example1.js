// const outer = () => {
//     const obj = {
//         name: "John",
//         age: 20,
//         city: "New York"
//     }

//     const obj2 = {
//         prev: obj,
//         name: "Jane",
//         fun: () =>  obj
//     }

//     return obj2
// }

// const obj = outer()

// console.log(obj)


function curry(fn) {
    const argsLength = fn.length 
    const allArgs = []

    return function curried(...args) {
        allArgs.push(...args)
        if(allArgs.length >= argsLength) {
            return fn.apply(this,allArgs)
        } else {
            return curried
        }
    }
}

function sum(a, b, c) { 
    return a + b + c;
}

const curriedSum = curry(sum)

// curriedSum(1,2,3)
// curriedSum(1,2)(3)