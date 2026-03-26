import { Schema,model } from "mongoose";

const productSchema = Schema({
    name:{
        type:String,
        trim:true,
        price:Number,
    },
    Menu:{
     type:String,
    } 
})

const productModel = model("PRODUCT",productSchema);

export default productSchema;