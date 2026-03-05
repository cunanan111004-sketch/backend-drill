//SQL
const connection = require('../config/db');

//Get all users
exports.getAllProducts=(req,res)=>{
    connection.query('SELECT * FROM pcs112_pao', (err,rows,fields)=>{
        if(err) throw err;
            res.json(rows);
    });
};

//Create a new user
//CRUD - Create
exports.createProduct=(req,res)=>{
    const {iname,uprice,quan,supplier}=req.body;
    connection.query('INSERT INTO pcs112_pao (itemName, unitPrice, quantity, supplier) VALUES (?,?,?,?)',[iname,uprice,quan,supplier],(err,results)=>{
        if(err) throw err;
            res.json({message: 'Product created succesfully', userId:results.insertId});
    });
};

