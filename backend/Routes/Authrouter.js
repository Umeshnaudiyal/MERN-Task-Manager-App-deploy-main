const authrouter=require('express').Router()

const { login, signup } = require('../Controllers/authcontroller');
const { Loginvalidation, Signupvalidation } = require('../middleware/authvalidation');

authrouter.post('/login',Loginvalidation,login)

authrouter.post('/signup',Signupvalidation,signup)


module.exports=authrouter
