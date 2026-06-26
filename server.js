import express from "express";
import { productRouter } from "./router/product.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

app.use(productRouter);

const port = 4000;
app.listen(port,()=>{
  console.log("server is running on ",port);
})