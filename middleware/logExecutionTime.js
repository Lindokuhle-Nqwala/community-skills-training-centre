// middleware/logExecutionTime.js
// Records how long a request takes and logs it to the console

function logExecutionTime(req, res, next) {
    const start = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(`${req.method} ${req.url} - ${duration}ms`);
    });

    next();
}

module.exports = logExecutionTime;