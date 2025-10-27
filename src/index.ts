import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { responseCode } from './utils/response-codes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// middlewares
app.use(bodyParser.json()); // for parsing application/json
app.use(bodyParser.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded


// Check if the app is running
app.get('/health', (req, res) => {
    res.status(responseCode.ok).json({
        status: 'OK',
        message: 'School Server is up and running smoothly'
    });
})


//start the app
app.listen(port, () => console.log(`School Server running on port ${port}`));