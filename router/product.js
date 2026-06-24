
import express from "express";
import { getHtmlPage, getProduct, postProduct } from "../controller/productController.js";
export const productRouter = express.Router();

productRouter.get("/",getHtmlPage);
productRouter.post("/product",postProduct);
productRouter.get("/product",getProduct);