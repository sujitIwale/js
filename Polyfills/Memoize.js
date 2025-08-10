function memoize(fn) {
    const cache = new Map();
  
    return function(...args) {
      const key = JSON.stringify(args);
      if (cache.has(key)) {
        return cache.get(key);
      }
  
      const result = fn.apply(this, args);
      cache.set(key, result);
      return result;
    };
  }  


function memoizeWithExpiry(fn, expiryTime) {
    const cache = new Map();
  
    return function(...args) {
      const key = JSON.stringify(args);
      const now = Date.now();
  
      if (cache.has(key)) {
        const { value, timestamp } = cache.get(key);
        if (now - timestamp < expiryTime) {
          return value; // Return cached value if not expired
        } else {
          cache.delete(key); // Remove expired cache
        }
      }
  
      const result = fn.apply(this, args);
      cache.set(key, { value: result, timestamp: now });
      return result;
    };
  }
  