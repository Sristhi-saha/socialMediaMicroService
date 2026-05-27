const express = require('express');
const router = express.Router();
const { asyncHandler, APIError } = require('../middleware/errorHandaler')

const items = [
    {id:1,name:'item1',price:10},
    {id:2,name:'item2',price:20},
    {id:3,name:'item3',price:30},
]

router.get('/',asyncHandler(async(req,res)=>{
    res.json(items);
}))

router.post('/items',asyncHandler(async(req,res)=>{
    if(!req.body.name){
        throw new APIError('Item name is required',400)
    }

    const newItem = {
        id: items.length+1,
        name:req.body.name
    }

    items.push(newItem)
    res.status(201).json(newItem);
}))


module.exports = router;