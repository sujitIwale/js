function promisePool(functions,limit) {
    return new Promise((resolve) => {
        let i =0
        let n = functions.length
        let inProgress = 0

        function callback() {
            if(i === n && inProgress === 0) {
                resolve()
            }
            while(i < n && inProgress < limit) {
                inProgress++
                functions[i++]().finally(() => {
                    inProgress--
                    callback()
                })
            }

        }

        callback()
    })
}


function promisePool2(functions, limit) {
    return new Promise((resolve, reject) => {
      let i = 0;
      let inProgress = 0;
      const results = [];
  
      function callback() {
        if (i === functions.length && inProgress === 0) {
          resolve(results);
          return;
        }
  
        while (i < functions.length && inProgress < limit) {
          const currentIndex = i;
          const fn = functions[i++];
          inProgress++;
  
          fn()
            .then((res) => {
              results[currentIndex] = res;
            })
            .catch((err) => {
              results[currentIndex] = err; // or reject(err) to fail fast
            })
            .finally(() => {
              inProgress--;
              callback();
            });
        }
      }
  
      callback();
    });
  }
  



// retry 

function retry(fn, maxRetries = 3) {
  return new Promise((resolve, reject) => {
      function attempt(retryCount = 0) {
          fn()
              .then(resolve)
              .catch(error => {
                  if (retryCount >= maxRetries) {
                      reject(error);
                  } else {
                      console.log(`Retry ${retryCount + 1}`);
                      setTimeout(() => attempt(retryCount + 1), 1000);
                  }
              });
      }
      attempt();
  });
}


/// queue

function queue(tasks) {
  return new Promise((resolve,reject) => {
    let current = 0
    const result = []
    const n = tasks.length
    
    function run() {
      if(current>=n) {
        resolve(result)
        return
      }
      let index = current
      const task = tasks[current++]

      task().then(v => {
        result[index]= v
      }).catch(e => {
        result[index] = e
      }).finally(() => {
        run()
      })
    }

    run()
  })
}