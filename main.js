const http = require('http');
const path = require('path');
const fs = require('fs');
const {program} = require('commander');


program
    .requiredOption('-p, --port <port>', 'port')
    .requiredOption('-h, --host <host>', 'host')
    .requiredOption('-c, --cache <path>', 'path to cache');

program.parse(process.argv);
const options = program.opts();

if(!fs.existsSync(options.cache)){
    console.log(`Directory ${options.cache} does not exist. Creating...`);
    fs.mkdirSync(options.cache, {recursive: true});
}

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
    res.end('Server is running');
});

server.listen(options.port, options.host, () => {
    console.log(`Server running at http://${options.host}:${options.port}/`);
    console.log(`Cache directory: ${options.cache}`);
});