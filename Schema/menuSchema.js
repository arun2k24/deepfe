import { Schema,model } from "mongoose";

const menuSchema = Schema({
    name:{
        type:String,
        trim:true,
    },
    description:{
     type:String,
    } 
})

const menuModel = model("MENU",menuSchema);

export default menuSchema;