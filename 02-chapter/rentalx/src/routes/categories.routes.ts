import { Router } from "express";
import { createCategoryController } from "../modules/cars/useCases/createCategory";
import { listCategoriesController } from "../modules/cars/useCases/listCategories/index";
import multer from "multer";

const categoriesRoutes = Router();

const upload = multer({
    dest: './tpm'
})

categoriesRoutes.post("/", (req, res) => {
    return createCategoryController.handle(req, res)
});

categoriesRoutes.get("/", (req, res) => {
    return listCategoriesController.hanlde(req, res)
});

categoriesRoutes.post('/import', upload.single("file"), (req, res) => {
    const { file } = req;
    return res.send();
})

export { categoriesRoutes };
