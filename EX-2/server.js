// server.js
// const http = require('http');

const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <html>
            <head><title>Home</title></head>
            <body>
                <h1>Welcome to the Home Page</h1>
                <p>This is a simple Node.js server.</p>
            </body>
        </html>
    `);
});

app.get('/about', (req, res) => {
    res.send(`
        <html>
            <head><title>About</title></head>
            <body>
                <h1>About us:</h1>
                <p>at CADT, we love node.js</p>
            </body>
        </html>
    `);
});

app.get('/contact-us', (req, res) => {
    res.send(`
        <html>
            <head><title>Contact</title></head>
            <body>
                <p>You can reach us vai email</p>
            </body>
        </html>
    `);
});

app.get('/products', (req, res) => {
    res.send(`
        <html>
            <head><title>Product</title></head>
            <body>
                <p>Buy one get one…</p>
            </body>
        </html>
    `);
});

app.get('/projects', (req, res) => {
    res.send(`
        <html>
            <head><title>Project</title></head>
            <body>
                <p>Here are our awesome projects</p>
            </body>
        </html>
    `);
});

app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});

//     if (url === '/' && method === 'GET') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         return res.end(`
//             <html>
//                 <head><title>Home</title></head>
//                 <body>
//                     <h1>Welcome to the Home Page</h1>
//                     <p>This is a simple Node.js server.</p>
//                 </body>
//             </html>
//         `);
//     }
//     // Implement more routes here
//     // About
//     else if(url === '/about' && method === 'GET'){
//         res.writeHead(200, {'content-type': 'text/html'});
//         return res.end(`
//             <html>
//                 <head><title>About</title></head>
//                 <body>
//                     <h1>About us:</h1>
//                     <p>at CADT, we love node.js</p>
//                 </body>
//             </html>
//         `);
//     }
//     //contact-us
//     else if(url === '/contact-us' && method === 'GET'){
//         res.writeHead(200, {'content-type': 'text/html'});
//         return res.end(`
//             <html>
//                 <head><title>Contact</title></head>
//                 <body>
//                     <p>You can reach us vai email</p>
//                 </body>
//             </html>
//         `);
//     }
//     // products
//     else if(url === '/products' && method === 'GET'){
//         res.writeHead(200, {'content-type': 'text/html'});
//         return res.end(`
//             <html>
//                 <head><title>Product</title></head>
//                 <body>
//                     <p>Buy one get one…</p>
//                 </body>
//             </html>
//         `);
//     }
//     // projects
//     else if(url === '/projects' && method === 'GET'){
//         res.writeHead(200, {'content-type': 'text/html'});
//         return res.end(`
//             <html>
//                 <head><title>Project</title></head>
//                 <body>
                    
//                     <p>Here are our awesome projects</p>
//                 </body>
//             </html>
//         `);
//     }
//     else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         return res.end('404 Not Found');
//     }
// });

// server.listen(3000, () => {
//     console.log('Server is running at http://localhost:3000');
// });
