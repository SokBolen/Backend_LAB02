// server.js
// const http = require('http');
const express = require('express');
const app = express();
const fs = require('fs');

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Welcome to the Home Page');
});

app.get('/contact', (req, res) => {
    res.send(`
        <form method="POST" action="/contact">
            <input type="text" name="name" placeholder="Your name" />
            <button type="submit">Submit</button>
        </form>
    `);
});

app.post('/contact', (req, res) => {
    const { name } = req.body;

    if (!name || name.trim() === '') {
        return res.status(400).send('Name is required');
    }

    fs.appendFile('submissions.txt', name + '\n', (err) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error saving submission');
        }

        res.send(`
            <html>
                <body>
                    <h1>Thank You!</h1>
                    <p>Your submission has been saved.</p>
                </body>
            </html>
        `);
    });
});

app.use((req, res) => {
    res.status(404).send('404 Not Found');
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});

//     if (url === '/' && method === 'GET') {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         return res.end('Welcome to the Home Page');
//     }

//     if (url === '/contact' && method === 'GET') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.end(`
//           <form method="POST" action="/contact">
//             <input type="text" name="name" placeholder="Your name" />
//             <button type="submit">Submit</button>
//           </form>
//         `);
//         return;
//     }

//     if (url === '/contact' && method === 'POST') {
//         // Implement form submission handling
//         let body = '';
//         req.on('data', chunk => {
//             body += chunk.toString();
//         });

//         req.on('end', () => {

//             console.log('Raw form data:', body);

//             const params = new URLSearchParams(body);
//             const name = params.get('name');
//             console.log('Parsed name:', name);

//             if (!name || name.trim() === '') {
//                 res.writeHead(400, { 'Content-Type': 'text/plain' });
//                 return res.end('Name is required');
//             }

//             // Save to file
//             fs.appendFile(
                
//                 'submissions.txt',
//                 name + '\n',
//                 (err) => {

//                     if (err) {
//                         console.error(err);

//                         res.writeHead(500, {
//                             'Content-Type': 'text/plain'
//                         });

//                         return res.end('Error saving submission');
//                     }

//                     // Success response
//                     res.writeHead(200, {
//                         'Content-Type': 'text/html'
//                     });

//                     return res.end(`
//                         <html>
//                             <body>
//                                 <h1>Thank You!</h1>
//                                 <p>Your submission has been saved.</p>
//                             </body>
//                         </html>
//                     `);
//                 }
//             );
//         });
//         return;
//     }

//     else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         return res.end('404 Not Found');
//     }
// });

// server.listen(3000, () => {
//     console.log('Server is running at http://localhost:3000');
// });
