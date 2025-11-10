"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http2_1 = __importDefault(require("http2"));
const fs = require("fs");
const server = http2_1.default.createSecureServer({
    key: fs.readFileSync('./keys/server.key'),
    cert: fs.readFileSync('./keys/server.crt'),
}, (req, res) => {
    console.log(req.url);
    //res.writeHead(200, {'Content-Type': 'text/html'});
    //res.write('<h1>Hola Mundo !</h1>');
    //res.write(`<h1>URL ${req.url}</h1>`);
    //res.end();
    //const data ={name: 'John Doe', age: 30, city: 'New York'};
    //res.writeHead(200, {'Content-Type': 'aplication / json'});
    //res.end( JSON.stringify(data));
    if (req.url === '/') {
        const htmlFile = fs.readFileSync('./public/index.html', 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text / html' });
        res.end(htmlFile);
        return;
        /*    }
            else {
                res.writeHead(404, {'Content-Type':'text/html'});
                res.end();
        */
    }
    // Express , Fastify, =>nest.js
    if (req.url?.endsWith('.js')) {
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
    }
    else if (req.url?.endsWith('.css')) {
        res.writeHead(200, { 'Content-Type': 'text/css' });
    }
    try {
        const responseContent = fs.readFileSync(`./public${req.url}`, 'utf-8');
        res.end(responseContent);
    }
    catch (error) {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end();
    }
});
server.listen(8080, () => {
    console.log('server running on port 8000');
});
//# sourceMappingURL=app.http2.js.map