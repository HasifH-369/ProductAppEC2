const express = require('express')
const router = express.Router()
const productModel = require('../Models/productData')
router.use(express.json())
router.use(express.urlencoded({ extended: true }));
const jwt = require('jsonwebtoken')
require('../db/connection')

function verifyToken(req,res,next){
     let token=req.headers.token
     try {
        if(!token) throw 'Unauthorized Access'
        let payload=jwt.verify(token,"secret")
        if(!payload) throw 'Unauthorised Access'
        next()

     } catch (error) {
        res.json({message:error})
     }
}

router.get('/',async(req,res)=>{
    try{
        const data = await productModel.find()
        res.status(200).send(data)
    }catch(error){
        console.error(error)
        res.status(500).send(' Data not found')
    }
})
router.post('/add',verifyToken,async(req,res)=>{
    try{
        const post = req.body
        const data = await productModel(post).save()
        res.status(200).send({ message:"product data added",products:data})
    }catch(error){
        console.error(error)
        res.status(500).send('Failed to add product data')
    }
})
router.post('/update/:id',verifyToken, async (req, res) => {
    try {
      await productModel.findByIdAndUpdate(req.params.id, req.body);
      res.redirect('/product');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });
router.delete('/delete/:id',verifyToken, async(req,res)=>{
    try{
        const id = req.params.id;
        await productModel.findByIdAndDelete(id);
        res.status(200).send({ message:"Product removed"})
    }catch(error){
        console.error(error)
        res.status(500).send('Failed to remove Product')
    }
})

router.get('/learn/:id', async (req, res) => {
    try {
        const id=req.params.id
        const data = await productModel.findById(id,req.body)
        res.status(200).send(data)
    }
    catch (err) {
        console.log(err)
    }
})

module.exports = router