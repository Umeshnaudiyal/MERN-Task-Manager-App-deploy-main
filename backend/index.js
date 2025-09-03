const express = require('express');
const app = express();
require('dotenv').config();
require('./Models/db');
const PORT = process.env.PORT || 8080;
const TaskRouter = require('./Routes/TaskRouter');
const bodyParser = require('body-parser');
const cors = require('cors');

const authrouter = require('./Routes/Authrouter');

app.get('/', (req, res) => {
    res.send('Hello from the server');
});
app.use(cors())
app.use(bodyParser.json());
app.use('/tasks', TaskRouter)
app.use('/',authrouter)

app.listen(PORT, () => {
    console.log(`Server is running on PORT=${PORT}`);
})