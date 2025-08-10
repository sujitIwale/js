export default function squashObject(obj,prefix='') {
    // throw 'Not implemented!';
    let output = {}
  
    for(let key in obj) {
      const val = obj[key]
      const newKey = prefix ? prefix + `${key ? '.' + key : ''}`: key
      if(val && typeof val === 'object') {
        output = {...output,...squashObject(val,newKey)}
      } else {
        output[newKey] = obj[key]
      }
    }
  
    return output
  }


function squashObjectCyclic(obj,prefix='',seen = new WeakSet()) {
    const output = {}

    if(obj && typeof obj === 'object') {
        // check if already visited i.e detect cycle
        if(seen.has(obj)) {
            output[prefix] = '[Circular Object]'
            return output
        }

        seen.add(obj)

        for(let key in obj) {
            const val = obj[key]
            const newKey = prefix ? prefix + "." + key : key
            if(val && typeof val === 'object') {
                const nested = squashObjectCyclic(val,newKey,seen)
                for(let nKey in nested) {
                    output[nKey] = nested[nKey]
                }
            } else {
                output[newKey] = val
            }
        }
    } else {
        output[prefix] = obj
    }

    return output
}