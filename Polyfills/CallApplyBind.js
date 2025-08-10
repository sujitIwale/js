// Call

Function.prototype.call = function(context, ...args) {
    // 1. Check if 'this' is callable (a function)
    if (typeof this !== 'function') {
        throw new TypeError(this + ' is not callable');
    }

    // 2. If context is null or undefined, mimic strict mode by calling function with this = context as-is
    if (context === null || context === undefined) {
        // Call function without binding to an object, so 'this' remains null/undefined
        return this(...args);
    }

    // 4. Use a unique symbol to avoid property collisions
    const tempFunName = Symbol('tempFunc');

    // 5. Assign the function to the temporary property on the context
    context[tempFunName] = this;

    // 6. Call the function with provided arguments
    const result = context[tempFunName](...args);

    // 7. Clean up the temporary property
    delete context[tempFunName];

    // 8. Return the result of the function call
    return result;
};


// apply

Function.prototype.apply = function(context, args) {
    // 1. Check if 'this' is a function
    if (typeof this !== 'function') {
        throw new TypeError(this + ' is not callable');
    }

    // 2. If context is null or undefined, fallback to globalThis (non-strict) or keep as is (strict mode)
    // Here, fallback to globalThis for simplicity
    context = context ?? globalThis;

    // 3. If args is null or undefined, call without arguments
    if (args == null) {
        args = [];
    } else if (!Array.isArray(args) && typeof args !== 'object' && typeof args !== 'function') {
        // If args is not array or array-like, throw TypeError
        throw new TypeError('CreateListFromArrayLike called on non-object');
    }

    // 4. Convert primitives to objects
    const ctx = Object(context);

    // 5. Create a unique temporary property
    const tempFunName = Symbol('tempFunc');

    // 6. Assign function to context property
    ctx[tempFunName] = this;

    // 7. Call function with spread args
    const result = ctx[tempFunName](...args);

    // 8. Clean up
    delete ctx[tempFunName];

    // 9. Return result
    return result;
};

// bind 

Function.prototype.myBind = function(context,...args) {
    if(typeof this !== 'function') {
        throw new Error('not a function')
    }

    if(!Array.isArray(args)) {
        throw TypeError('Provided arg is not array')
    }

    context.fn = this
    return function(...newArgs) {
        return context.fn(...args,...newArgs)
    }
}