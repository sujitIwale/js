export default function flatten1(value) {
    const output = []
  
    for(let i=0;i<value.length;i++) {
      const el = value[i]
  
      if(Array.isArray(el)) {
         
      } else {
        output.push(el)
      }
    }
  
    return output
  }


  export default function flatten2(value) {
    const output = [];
  
    function helper(arr) {
      for (let i = 0; i < arr.length; i++) {
        const el = arr[i];
  
        if (Array.isArray(el)) {
          helper(el);
        } else {
          output.push(el);
        }
      }
    }
  
    helper(value);
  
    return output;
  }

  // n depth
  var flat = function (arr, n) {
    if(n === 0) return arr
    const output = []


    function process(arr,current) {
        if(current > n) {
            output.push(arr)
        } else {
            for(let i=0;i<arr.length;i++) {
                const el = arr[i]
                if(Array.isArray(el)) {
                    process(el,current+1)
                } else {
                    output.push(el)
                }
            }
        }
    }

    process(arr,0)

    return output
};

// n depth
var flat2 = function (arr, n) {
    if(n === 0) return arr
    const output = []


    function process(arr,current) {
        for(let i=0;i<arr.length;i++) {
            const el = arr[i]
            if(Array.isArray(el) && current < n) {
                process(el,current+1)
            } else {
                output.push(el)
            }
        }
    }

    process(arr,0)

    return output
};


const input = document.createElement('input')

input.addEventListener('keyup')