const http = require("http");

http.createServer(function (req, res) {
	res.write("Stand back! You computer is about to explode! (just kidding)");
	res.end();
}).listen(3000, '127.0.0.1');

console.log("Server started on port 3000");
