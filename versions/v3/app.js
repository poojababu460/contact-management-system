const express = require('express');
const app = express();
const port = 3003;

app.use(express.json());

let contacts = [];

// Home route
app.get('/', (req, res) => {
    res.json({ message: "Contact Management System v3 - Full Featured with Search", version: "v3" });
});

// Add Contact (v1 feature)
app.post('/add', (req, res) => {
    const { name, phone, email } = req.body;
    
    if (!name || !phone || !email) {
        return res.status(400).json({ error: 'Name, phone, and email are required' });
    }
    
    const contact = { id: Date.now(), name, phone, email, createdAt: new Date(), updatedAt: new Date() };
    contacts.push(contact);
    res.status(201).json({ message: "Contact Added", contact });
});

// View Contacts (v1 feature)
app.get('/contacts', (req, res) => {
    res.json({ version: "v3", count: contacts.length, data: contacts });
});

// Edit Contact (v2 feature)
app.put('/edit/:id', (req, res) => {
    const contactId = parseInt(req.params.id);
    const contact = contacts.find(c => c.id === contactId);
    
    if (!contact) {
        return res.status(404).json({ error: 'Contact not found' });
    }
    
    const { name, phone, email } = req.body;
    if (name) contact.name = name;
    if (phone) contact.phone = phone;
    if (email) contact.email = email;
    contact.updatedAt = new Date();
    
    res.json({ message: "Contact Updated", contact });
});

// Delete Contact (v2 feature)
app.delete('/delete/:id', (req, res) => {
    const contactId = parseInt(req.params.id);
    const index = contacts.findIndex(c => c.id === contactId);
    
    if (index === -1) {
        return res.status(404).json({ error: 'Contact not found' });
    }
    
    const deletedContact = contacts.splice(index, 1);
    res.json({ message: "Contact Deleted", contact: deletedContact[0] });
});

// Search Contact (v3 feature)
app.get('/search', (req, res) => {
    const { query } = req.query;
    
    if (!query) {
        return res.status(400).json({ error: 'Search query is required' });
    }
    
    const results = contacts.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.phone.includes(query) ||
        c.email.toLowerCase().includes(query.toLowerCase())
    );
    
    res.json({ version: "v3", query, count: results.length, data: results });
});

// Advanced search endpoint
app.post('/search/advanced', (req, res) => {
    const { name, phone, email } = req.body;
    
    const results = contacts.filter(c => {
        let match = true;
        if (name) match = match && c.name.toLowerCase().includes(name.toLowerCase());
        if (phone) match = match && c.phone.includes(phone);
        if (email) match = match && c.email.toLowerCase().includes(email.toLowerCase());
        return match;
    });
    
    res.json({ version: "v3", count: results.length, data: results });
});

app.listen(port, () => {
    console.log(`[v3] Contact Management System running on port ${port}`);
});
