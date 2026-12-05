import { Router } from "express";
import { validateQuery } from "../../middleware/validateRequest.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import {
  getArticleById,
  getNews,
  getSources,
  searchNews,
} from "./news.controller.js";
import { newsQuerySchema } from "./news.schema.js";

export const newsRouter = Router();

newsRouter.get("/news", validateQuery(newsQuerySchema), asyncHandler(getNews));
newsRouter.get("/news/search", validateQuery(newsQuerySchema), asyncHandler(searchNews));
newsRouter.get("/news/:id", asyncHandler(getArticleById));
newsRouter.get("/sources", asyncHandler(getSources));
