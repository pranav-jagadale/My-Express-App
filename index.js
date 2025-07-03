const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const Contact = require('./models/Contact'); // Schema file
const { ObjectId } = mongoose.Types;

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'home.html'));
});


// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/contactdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB error:', err));

// Middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: false }));

// Home route
app.get('/', (req, res) => {
  res.send('Hello, Pranav! Express + MongoDB Web App is running.');
});

// Show contact form
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'form.html'));
});

// Handle form submission
app.post('/submit-contact', async (req, res) => {
  const { name, email } = req.body;
  const newContact = new Contact({ name, email });
  await newContact.save();
  res.redirect('/contacts');
});

// Show all contacts with Delete button
// app.get('/contacts', async (req, res) => {
//   const contacts = await Contact.find().sort({ createdAt: -1 });

//   let html = '<h1>Contact List</h1><ul>';
//   contacts.forEach(c => {
//     html += `<li>
//                ${c.name} - ${c.email}
//                <a href="/delete/${c._id}" style="color:red;">[Delete]</a>
//              </li>`;
//   });
//   html += '</ul><a href="/contact">➕ Add Another Contact</a>';
//   res.send(html);
// });
// app.get('/contacts', async (req, res) => {
//   const contacts = await Contact.find().sort({ createdAt: -1 });

//   let html = `
//     <!DOCTYPE html>
//     <html lang="en">
//     <head>
//       <meta charset="UTF-8">
//       <title>Contact List</title>
//       <style>
//         body {
//           margin: 0;
//           padding: 40px;
//           font-family: 'Segoe UI', sans-serif;
//           background: linear-gradient(to right, #e3ffe7, #d9e7ff);
//         }
//         h1 {
//           text-align: center;
//           color: #333;
//           margin-bottom: 30px;
//         }
//         .container {
//           max-width: 600px;
//           margin: 0 auto;
//         }
//         ul {
//           list-style: none;
//           padding: 0;
//         }
//         li {
//           background: white;
//           margin-bottom: 15px;
//           padding: 20px;
//           border-radius: 12px;
//           box-shadow: 0 4px 8px rgba(0,0,0,0.1);
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }
//         .contact-info {
//           font-size: 18px;
//         }
//         .delete {
//           background: #ff4d4d;
//           color: white;
//           padding: 8px 16px;
//           border: none;
//           border-radius: 8px;
//           text-decoration: none;
//           font-weight: bold;
//           transition: background 0.3s ease;
//         }
//         .delete:hover {
//           background: #e60000;
//         }
//         .back {
//           display: block;
//           text-align: center;
//           margin-top: 30px;
//           text-decoration: none;
//           color: #0072ff;
//           font-weight: bold;
//           font-size: 16px;
//         }
//       </style>
//     </head>
//     <body>
//       <div class="container">
//         <h1>Contact List</h1>
//         <ul>`;

//   contacts.forEach(c => {
//     html += `
//       <li>
//         <span class="contact-info">${c.name} - ${c.email}</span>
//         <a class="delete" href="/delete/${c._id}">Delete</a>
//       </li>`;
//   });

//   html += `
//         </ul>
//         <a class="back" href="/">← Back to Home</a>
//       </div>
//     </body>
//     </html>
//   `;

//   res.send(html);
// });

app.get('/contacts', async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  let html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Contact List</title>
      <style>
        body {
          font-family: 'Segoe UI', sans-serif;
          background: #f0f4f8;
          padding: 40px;
        }
        h1 {
          text-align: center;
          color: #0072ff;
        }
        table {
          width: 100%;
          max-width: 800px;
          margin: 20px auto;
          border-collapse: collapse;
          background: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          border-radius: 10px;
          overflow: hidden;
        }
        th, td {
          padding: 16px 20px;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }
        th {
          background-color: #0072ff;
          color: white;
        }
        tr:hover {
          background-color: #f2f2f2;
        }
        .delete-btn {
          background-color: #ff4d4d;
          color: white;
          padding: 8px 14px;
          border: none;
          border-radius: 6px;
          text-decoration: none;
          font-weight: bold;
          transition: 0.3s;
        }
        .delete-btn:hover {
          background-color: #d11a2a;
        }
        .back {
          display: block;
          text-align: center;
          margin-top: 30px;
          color: #0072ff;
          text-decoration: none;
          font-size: 16px;
        }
        .back:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <h1>Contact List</h1>
      <table>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Action</th>
        </tr>`;

  contacts.forEach(c => {
    html += `
        <tr>
          <td>${c.name}</td>
          <td>${c.email}</td>
          <td><a class="delete-btn" href="/delete/${c._id}">Delete</a></td>
        </tr>`;
  });

  html += `
      </table>
      <a class="back" href="/">← Back to Home</a>
    </body>
    </html>
  `;

  res.send(html);
});

// Delete contact
app.get('/delete/:id', async (req, res) => {
  const contactId = req.params.id;

  try {
    await Contact.findByIdAndDelete(contactId);
    res.redirect('/contacts');
  } catch (err) {
    res.send('❌ Error deleting contact.');
  }
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});

