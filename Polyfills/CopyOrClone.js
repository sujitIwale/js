

function deepCopy(item) {
    if(typeof item !== 'object') {
        return item
    } else if(Array.isArray(item)) {
        return item.map(v => deepCopy(v))
    } else {
        // it must be object
        return Object.keys(item).reduce((acc,curr) => {
            acc[curr] = deepCopy(item[curr])
            return acc
        },{})
    }
}

// handle cases like reference cycle 
function deepCopy2(item,seenMap = new WeakMap()) {
    if(item === null || typeof item !== 'object') {
        return item
    }

    if(seenMap.has(item)) {
        // return already cloned item
        return seenMap.get(item)
    }

    let result

    if(Array.isArray(item)) {
        result = []
        seenMap.set(item,result)

        for(let i=0;i<item.length;i++) {
            result[i] = deepCopy(item[i],seenMap)
        }
    } else {
        result = {}
        seenMap.set(item,result)

        for(let key of Object.keys(item)) {
            result[key] = deepCopy(item[key],seenMap)
        }
    }

    return result
}