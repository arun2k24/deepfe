import productSchema from "../Schema/productSchema";


export const productCreate =async(req,res)=>{
try{
await productModel.create(req.body);
res
   .status(200)
   .json({
    message:"Product Retrieved successfully",
    status: true,})
}catch(error){

 res.status(500).json({
      message: "Error creating product",
      status: false,
      error: error.message,
    });
console.log(error)
}
};

//productgetid
export const productGetId = async (req,res)=>{
    try{
 const getData= await productModel.findById(req.params.id);
 res.status(200).json({
    message:"Data connect successfully",
    data:getData,
    status: true
})
    }catch(error){
res.status(500).json({
    message:" server error",
    status:false,
})
}}

//productupdate patch

export const productupdateId = async (req,res)=>{
  try{
const getData=await productModel.findByIdAndUpdate(req.params.id,req.body,{new:true});
res.status(200).json({
  
    message:"Data connect successfully",
    data:getData,
    status: true
    
})
  }catch(error){
res.status(401).json({
    message:"Data connect fail",
    
    status: true
})
  }
}
//delete
export const productDelete = async (req,res)=>{
  try{
const getData=await productModel.findByIdAndDelete(req.params.id);
res.status(200).json({
  
    message:"Data Delete successfully",
    data:getData,
    status: true
    
})
  }catch(error){
res.status(401).json({
    message:"Data fail",
    
    status: true
})
  }
}
//productgetall
export const productGetAll = async (req,res)=>{
    try{
 const getData= await productModel.find();
 res.status(200).json({
    message:"All Product Fetched succesfully",
    data:getData,
    status: true
})
    }catch(error){
res.status(500).json({
    message:" server error",
    status:false,
})
}}

export default productModel