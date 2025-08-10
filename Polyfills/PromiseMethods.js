// allSettled

function allSettled(promises) {
    const output = []
    let completed = 0
    const total = promises.length

    return new Promise((resolve) => {
        if(!total) resolve([])
        for(let i=0;i<total;i++) {
            const pr = promises[i]
            Promise.resolve(pr).then((value) => {
                output[i] = {status: 'fulfilled',value}
            }).catch((err) => {
                output[i] = {status: 'rejected',reason:err}
            }).finally(() => {
                completed++
                if(completed === total) {
                    resolve(output)
                }
            })
        }
    })
}

// without finally
function allSettled2(promises) {
    const output = []
    let completed = 0
    const total = promises.length

    return new Promise((resolve) => {
        if(!total) resolve([])
        for(let i=0;i<total;i++) {
            const pr = promises[i]
            Promise.resolve(pr).then((value) => {
                output[i] = {status: 'fulfilled',value}
            }).catch((err) => {
                output[i] = {status: 'rejected',reason:err}
            }).then(() => {
                completed++
                if(completed === total) {
                    resolve(output)
                }
            })
        }
    })
}


function allSettled3(promises) {
    const output = []
    let completed = 0
    const total = promises.length

    return new Promise((resolve) => {
        if(!total) resolve([])
        for(let i=0;i<total;i++) {
            const pr = promises[i]
            Promise.resolve(pr).then((value) => {
                output[i] = {status: 'fulfilled',value}
            },(err) => {
                output[i] = {status: 'rejected',reason:err}
            }).then(() => {
                completed++
                if(completed === total) {
                    resolve(output)
                }
            })
        }
    })
}


if (!Promise.race) {
    Promise.race = function (promises) {
      return new Promise((resolve, reject) => {
        for (const p of promises) {
          Promise.resolve(p).then(resolve, reject);
        }
      });
    };
  }
  


  Promise.any = function (promises) {
    return new Promise((res, rej) => {
      const errors = [];
      let count = 0;
      const total = promises.length;

      if (total === 0) {
        return rej(new AggregateError([], 'All promises were rejected'));
      }

      for (const p of promises) {
        Promise.resolve(p)
          .then(res)
          .catch(e => {
            errors.push(e);
            count++;
            if (count === total) {
              rej(new AggregateError(errors, 'All promises were rejected'));
            }
          });
      }
    });
  };