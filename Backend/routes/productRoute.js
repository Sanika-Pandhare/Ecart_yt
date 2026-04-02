import express from "express";
import { addproduct, deleteProduct, getAllProduct, updateProduct } from "../controllers/productController.js";
import { isAuthenticated, isAdmin } from "../middleware/isAuthenticated.js";
import { multipleUpload } from "../middleware/multer.js";

const router = express.Router();

router.post("/add", isAuthenticated, isAdmin, multipleUpload, addproduct);

router.get("/getallproducts", getAllProduct);

router.delete('/delete/:productId',isAuthenticated,isAdmin,deleteProduct);

router.put('/update/:productId',isAuthenticated,isAdmin,multipleUpload,updateProduct);


export default router;