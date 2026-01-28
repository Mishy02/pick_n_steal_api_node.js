import express from 'express';
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.json({ 
        message: 'Welcome to PICK \'n STEAL API!',
        description: 'Retail management API for employees and managers',
        availableEndpoints: {
            employees: ['GET /employees', 'POST /employees', 'PUT /employees', 'PATCH /employees', 'DELETE /employees'],
            managers: ['GET /managers', 'POST /managers', 'PUT /managers', 'PATCH /managers', 'DELETE /managers']
        }
    });
});

// Employee routes
app.get('/employees', (req, res) => {
    res.json({ 
        message: 'This is the GET employees endpoint',
        description: 'Retrieves all employee records from the database',
        action: 'Fetching employee data'
    });
});

app.post('/employees', (req, res) => {
    res.json({ 
        message: 'This is the POST employees endpoint',
        description: 'Adds a new employee record to the database',
        action: 'Creating new employee record'
    });
});

app.put('/employees', (req, res) => {
    res.json({ 
        message: 'This is the PUT employees endpoint',
        description: 'Replaces an entire employee record in the database',
        action: 'Replacing employee record'
    });
});

app.patch('/employees', (req, res) => {
    res.json({ 
        message: 'This is the PATCH employees endpoint',
        description: 'Updates specific fields of an employee record',
        action: 'Updating employee information'
    });
});

app.delete('/employees', (req, res) => {
    res.json({ 
        message: 'This is the DELETE employees endpoint',
        description: 'Removes an employee record from the database',
        action: 'Deleting employee record'
    });
});

// Manager routes
app.get('/managers', (req, res) => {
    res.json({ 
        message: 'This is the GET managers endpoint',
        description: 'Retrieves all manager records from the database',
        action: 'Fetching manager data'
    });
});

app.post('/managers', (req, res) => {
    res.json({ 
        message: 'This is the POST managers endpoint',
        description: 'Adds a new manager record to the database',
        action: 'Creating new manager record'
    });
});

app.put('/managers', (req, res) => {
    res.json({ 
        message: 'This is the PUT managers endpoint',
        description: 'Replaces an entire manager record in the database',
        action: 'Replacing manager record'
    });
});

app.patch('/managers', (req, res) => {
    res.json({ 
        message: 'This is the PATCH managers endpoint',
        description: 'Updates specific fields of a manager record',
        action: 'Updating manager information'
    });
});

app.delete('/managers', (req, res) => {
    res.json({ 
        message: 'This is the DELETE managers endpoint',
        description: 'Removes a manager record from the database',
        action: 'Deleting manager record'
    });
});

// Handle 404 - Route not found
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Route not found',
        message: 'The requested endpoint does not exist',
        availableEndpoints: ['/employees', '/managers']
    });
});

// Start server
app.listen(port, () => {
    console.log(`PICK 'n STEAL API is running on http://localhost:${port}`);
    console.log('Test endpoints using:');
    console.log('- GET http://localhost:3000/employees');
    console.log('- GET http://localhost:3000/managers');
});