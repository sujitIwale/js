function mySetTimeOut(callback,delay) {
    const started = Date.now()

    function check() {
        if(Date.now() - started >= delay) {
            callback()
        } else {
            requestIdleCallback(check)
        }
    }

    requestIdleCallback(check)

    return "id"
}


(function() {
    let currentId = 0
    let timers = {}

    window.setTimeout = function setTimeout(callback,timeout,...args) {
        const started = Date.now()
        const id = currentId++

        function check() {
            if(!timers[id]) return
            if(Date.now() - started >= timeout) {
                callback(...args)
                delete timers[id]
            } else {
                requestIdleCallback(check)
            }
        }

        timers[id] = true

        requestIdleCallback(check)

        return id
    }


    window.clearTimeout = function clearTimeout(id) {
        delete timers[id]
    }


}())