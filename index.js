// 1. What is the Node.js Event Loop? (0.5 Grade)

// A mechanism that allows Node.js to perform non-blocking I/O by offloading operations 
// and continuously checks whether there are callbacks ready to execute.



// 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)

// libuv is the library that gives Node.js asynchronous capabilities and 
// Node.js uses Libuv to handle asynchronous  I/O operations through
//  a single-threaded, event-driven architecture.

// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)

// 1. Client sends request
// 2. OS receives packets
// 3. Node API receives it
// 4. Event Loop notices the event
// 5. V8 executes your code
// 6. Async operation begins
// 7. libuv takes over
// 8. Operation finishes
// 9. Callback enters the queue
// 10. Event Loop executes callback
// 11. Response



// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)

// Call Stack: keeps track of the JavaScript functions currently being executed
// Event Queue: stores callbacks that are ready to be executed
// Event Loop: checks whether the Call Stack is empty and moves callbacks from the queue to the stack



// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)

// The thread pool, provided by the libuv library, is used for tasks like file system
//  operations, DNS lookups, and certain cryptographic functions.The
//  thread pool size can be adjusted using the UV_THREADPOOL_SIZE environment variable.



// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)

// Blocking code makes the current JavaScript execution wait until the operation finishes.
// Non-blocking code starts an operation and allows Node.js to continue executing other code.


