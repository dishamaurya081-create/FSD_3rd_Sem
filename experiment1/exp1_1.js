const EventEmitter = require('events');

const myEmitter = new EventEmitter();

// greet event
myEmitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

// exit even
myEmitter.on('exit', () => {
    console.log("Goodbye! Exiting program...");
});

// Trigger even
myEmitter.emit('greet');
myEmitter.emit('exit');