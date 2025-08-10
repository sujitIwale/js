// partial application
function multiply(a, b, c) {
    return a * b * c;
  }
  
  // Partially applying 'a = 2'
  function partialMultiplyBy2(b, c) {
    return multiply(2, b, c);
  }
  
  console.log(partialMultiplyBy2(3, 4)); // 24
  



function multiply(a) {
    return function(b) {
        return function(c) {
            return a*b*c
        }
    }
}

const aMultiply = a => b => c => a * b * c


const curriedSum = a => b => c => a + b + c;

// Using partial application on a curried function
const add5 = curriedSum(2)(3);  // Partially applied with a=2, b=3

console.log(add5(4)); // 9


const handleChange = field => e => {
    setState({ [field]: e.target.value });
  };
  
//   <input onChange={handleChange("email")} />
  