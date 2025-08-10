(function (global) {
    if (typeof global.Promise !== "undefined") {
      return; // Native Promise exists, no need to polyfill
    }
  
    function isFunction(fn) {
      return typeof fn === "function";
    }
  
    function Promise(executor) {
      if (!isFunction(executor)) {
        throw new TypeError("Promise executor is not a function");
      }
  
      var self = this;
      self._state = "pending"; // "pending", "fulfilled", "rejected"
      self._value = undefined; // fulfillment value or rejection reason
      self._handlers = [];
  
      function fulfill(value) {
        if (self._state !== "pending") return;
        self._state = "fulfilled";
        self._value = value;
        executeHandlers();
      }
  
      function reject(reason) {
        if (self._state !== "pending") return;
        self._state = "rejected";
        self._value = reason;
        executeHandlers();
      }
  
      function executeHandlers() {
        if (self._state === "pending") return;
  
        // Execute handlers asynchronously
        setTimeout(function () {
          while (self._handlers.length) {
            var handler = self._handlers.shift();
  
            if (self._state === "fulfilled") {
              if (!handler.onFulfilled) {
                handler.resolve(self._value);
              } else {
                try {
                  var result = handler.onFulfilled(self._value);
                  handler.resolve(result);
                } catch (err) {
                  handler.reject(err);
                }
              }
            } else if (self._state === "rejected") {
              if (!handler.onRejected) {
                handler.reject(self._value);
              } else {
                try {
                  var result = handler.onRejected(self._value);
                  handler.resolve(result);
                } catch (err) {
                  handler.reject(err);
                }
              }
            }
          }
        }, 0);
      }
  
      self.then = function (onFulfilled, onRejected) {
        return new Promise(function (resolve, reject) {
          self._handlers.push({
            onFulfilled: isFunction(onFulfilled) ? onFulfilled : null,
            onRejected: isFunction(onRejected) ? onRejected : null,
            resolve: resolve,
            reject: reject,
          });
          executeHandlers();
        });
      };
  
      self.catch = function (onRejected) {
        return self.then(null, onRejected);
      };
  
      try {
        executor(fulfill, reject);
      } catch (err) {
        reject(err);
      }
    }



    ////// 
  
    Promise.resolve = function (value) {
      if (value instanceof Promise) {
        return value;
      }
      return new Promise(function (resolve) {
        resolve(value);
      });
    };
  
    Promise.reject = function (reason) {
      return new Promise(function (_, reject) {
        reject(reason);
      });
    };
  
    Promise.all = function (iterable) {
      return new Promise(function (resolve, reject) {
        if (!iterable || typeof iterable[Symbol.iterator] !== "function") {
          return reject(new TypeError("Argument is not iterable"));
        }
        var results = [];
        var remaining = 0;
        var index = 0;
  
        for (var item of iterable) {
          (function (i, promise) {
            remaining++;
            Promise.resolve(promise).then(
              function (value) {
                results[i] = value;
                remaining--;
                if (remaining === 0) {
                  resolve(results);
                }
              },
              function (err) {
                reject(err);
              }
            );
          })(index++, item);
        }
  
        if (index === 0) {
          resolve([]);
        }
      });
    };
  
    Promise.race = function (iterable) {
      return new Promise(function (resolve, reject) {
        if (!iterable || typeof iterable[Symbol.iterator] !== "function") {
          return reject(new TypeError("Argument is not iterable"));
        }
  
        for (var item of iterable) {
          Promise.resolve(item).then(resolve, reject);
        }
      });
    };
  
    global.Promise = Promise;
  })(typeof window !== "undefined" ? window : global);
  