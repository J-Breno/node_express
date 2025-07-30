import { CategoriesRepository } from "../../repositories/CategoriesRepository";
import { ListCategoriesController } from "./ListCategoriesController";
import { ListCategoriesUseCase } from "./ListCategoryUseCase";

const listCategoriesRepository = new CategoriesRepository();
const listCategoriesUseCase = new ListCategoriesUseCase(listCategoriesRepository)
export const listCategoriesController = new ListCategoriesController(listCategoriesUseCase);
