import { CategoriesRepository } from "../../repositories/implementations/CategoriesRepository";
import { ListCategoriesController } from "./ListCategoriesController";
import { ListCategoriesUseCase } from "./ListCategoryUseCase";

const listCategoriesRepository = null;
const listCategoriesUseCase = new ListCategoriesUseCase(
  listCategoriesRepository
);
export const listCategoriesController = new ListCategoriesController(
  listCategoriesUseCase
);
