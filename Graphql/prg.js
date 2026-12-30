/*Using node.js's bulit in events module, create an Event Emitter. Register multiple listerners for a response event, then emit the event by passing name and id as arguments and display them in the console.*/

const EventEmitter = require('events');
const eventEmitter = new EventEmitter();

eventEmitter.on('response', (name, id) => {
    console.log(`Name: ${name}, ID: ${id}`);
});

eventEmitter.emit('response', 'John Doe', 123);