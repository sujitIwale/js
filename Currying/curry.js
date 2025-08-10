function curry(fn) {
    return function curried(...args) {
        if(args.length >= fn.length) {
            return fn.apply(this,args)
        } else {
            return function(...newArgs) {
                return curried(...args,...newArgs)
            }
        }
    }
}

function sum(a, b, c) { 
    return a + b + c;
}

const curriedSum = curry(sum)

curriedSum(1,2,3)
curriedSum(1,2)(3)