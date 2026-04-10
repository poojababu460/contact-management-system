const express = require('express');
const app = express();
const port = 3002;

app.use(express.json());

let contacts = [];

// Home route
app.get('/', (req, res) => {
    res.json({ message: "Contact Management System v2 - Add, View, Edit & Delete", version: "v2" });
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
    res.json({ version: "v2", count: contacts.length, data: contacts });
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

app.listen(port, () => {
    console.log(`[v2] Contact Management System running on port ${port}`);
});
