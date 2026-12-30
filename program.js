/*Write a Node.js program to create a basic HTTP server that handles different URL routes.

The server should:

Display "Home Page" when the user visits /.

DISPLAY "About Page" when the user visits /about.
Return a 404 status code and display "Page not Found"for any invalid URL.
Provide a link to return to the Home Page on the 404 page.
Run the server on port 3000
*/

const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url == "/") {
        res.write("Home Page");
        res.end();
    }

    else if (req.url == "/about") {
        res.write("About Page");
        res.end();
    }

    else {
        res.write("Page Not Found");
        res.end();
    }

});

server.listen(3000);

console.log("Server started on port 3000");
