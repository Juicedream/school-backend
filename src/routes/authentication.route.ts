import express from 'express';
import { responseCode } from '../utils/response-codes.js';
import { defaultResponse } from '../utils/response.js';
import { errorMessage, successMessage } from '../utils/response-messages.js';
import { login } from '../utils/authentication-payload-format.js';


const router = express.Router();


router
    .post("/login", (req, res) => {
        const parsedData = login.safeParse(req.body);
        // console.log(parsedData?.data);
        let error_message = "" as string;
        if(!parsedData?.data){
            error_message = parsedData.error.issues.map(issue => issue.message).join(', ');
            return res.status(responseCode.unauthorized).json(defaultResponse(responseCode.unauthorized, error_message) );
        }
        const { username, password } = parsedData.data;
        if(username !== 'admin' || password !== 'password123'){
            return res.status(responseCode.unauthorized).json(defaultResponse(responseCode.unauthorized, errorMessage['login-failed']) );
        }

        res
            .status(responseCode.ok)
            .json(defaultResponse(
                responseCode.ok,
                successMessage['login-success']
            ))
    })










export default router;