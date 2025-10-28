import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { responseCode } from './utils/response-codes.js';
import AuthenticationRouter from './routes/authentication.route.js';
import { mongoDbConnection } from './utils/dbConnection.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const apiPath = '/api/v1';

// express middlewares
app.use(bodyParser.json()); // for parsing application/json
app.use(bodyParser.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded


//external middlewares
app.use(apiPath, AuthenticationRouter); // Mount Authentication Router


// Check if the app is running
app.get('/health', (req, res) => {
    res.status(responseCode.ok).json({
        status: 'OK',
        message: 'School Server is up and running smoothly'
    });
});

//connect to MongoDB
mongoDbConnection();


//start the app
app.listen(port, () => console.log(`School Server running on port ${port}`));