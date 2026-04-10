const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

let contacts = [];

// Home route
app.get('/', (req, res) => {
    res.json({ message: "Contact Management System v1 - Add & View", version: "v1" });
});

// Add Contact (v1)
app.post('/add', (req, res) => {
    const { name, phone, email } = req.body;
    
    if (!name || !phone || !email) {
        return res.status(400).json({ error: 'Name, phone, and email are required' });
    }
    
    const contact = { id: Date.now(), name, phone, email, createdAt: new Date() };
    contacts.push(contact);
    res.status(201).json({ message: "Contact Added", contact });
});

// View Contacts (v1)
app.get('/contacts', (req, res) => {
    res.json({ version: "v1", count: contacts.length, data: contacts });
});

app.listen(port, () => {
    console.log(`[v1] Contact Management System running on port ${port}`);
});
