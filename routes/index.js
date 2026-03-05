const express=require('express');
const router=express.Router();
const userController=require('../controllers/userController');

//Routes to get all user
router.get('/products', userController.getAllProducts);

//Routes to create a new user
router.post('/products', userController.createProduct);

module.exports=router; 