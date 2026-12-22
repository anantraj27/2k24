export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);  // server logs mein full error dikhega

  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong";

    if(err.customError){
        return res.status(statusCode).json({
        success: false,
        data: null,
        error: message,
    });
  }
  console.error(err.stack);  
    return res.status(500).json({
        success: false,
        data: null,
       error: err.message
    });



};

/*

The 5-Point Middleware Cheat Sheet

1. The Definition. Middleware is a function between the request and response that has access to
 (req, res, next).

2. The Two Actions. Every middleware must either end the cycle (send a response) or call next() 
to move forward (otherwise the request hangs).

3. Global vs. Route. Global (app.use()) goes at the top and runs on every request
 (unless stopped early). Route (app.get('/path', fn, handler)) runs only on that specific route.
=> there can be sequence of middleware in route middleaware 

4. Error Middleware (4 Params). Error middleware always has 4 parameters: (err, req, res, next). 
That 4th parameter is how Express knows to skip it during normal requests.

5. Error Placement. Always put global error middleware at the very bottom of your
 file—after all routes—so it can catch errors from everything above it.



Express.js – next() (Quick Revision Notes)
Definition: next() is a callback provided by Express middleware to pass control to the next middleware or route handler in the current request chain.
1. Three important uses
Syntax	Purpose
next()	Continue to the next middleware/handler
next(error)	Forward error to error-handling middleware
next('route')	Skip remaining callbacks of the current ro

.Error middleware has 4 parameters: (err, req, res, next).
.Register it after routes.
.next(error) forwards errors to it.
*/