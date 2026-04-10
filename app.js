const express = require('express');
const app = express();

app.use(express.json());

let contacts = [];

// Home route (test)
app.get('/', (req, res) => {
    res.send("Contact Management System Running");
});

// Add Contact (v1)
app.post('/add', (req, res) => {
    const { name, phone, email } = req.body;
    contacts.push({ name, phone, email });
    res.send("Contact Added");
});

// View Contacts (v1)
app.get('/contacts', (req, res) => {
    res.json(contacts);
});

// Edit Contact (v2)
app.put('/edit/:name', (req, res) => {
    contacts = contacts.map(c =>
        c.name === req.params.name ? req.body : c
    );
    res.send("Contact Updated");
});

// Delete Contact (v2)
app.delete('/delete/:name', (req, res) => {
    contacts = contacts.filter(c => c.name !== req.params.name);
    res.send("Contact Deleted");
});

// Search Contact (v3)
app.get('/search/:name', (req, res) => {
    const result = contacts.filter(c =>
        c.name.toLowerCase().includes(req.params.name.toLowerCase())
    );
    res.json(result);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
