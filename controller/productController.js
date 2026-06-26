import path from "path";


let product = [];

export const getHtmlPage = (req,res)=>{
  res.sendFile(path.resolve("html/readFile.html"));
};

export function postProduct(req,res){
  const {productName} = req.body;
  product.push(productName);
  // res.redirect("/product");
};

export function getProduct(req,res){
  res.json({
    product
  })
};
