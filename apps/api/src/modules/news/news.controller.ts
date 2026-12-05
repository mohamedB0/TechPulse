import type { Request, Response } from "express";
import { AppError } from "../../middleware/errorHandler.js";
import type { NewsQueryInput } from "./news.schema.js";
import { newsService } from "./news.service.js";

export async function getNews(req: Request, res: Response) {
  const query = req.query as unknown as NewsQueryInput;
  const result = await newsService.queryNews(query);
  res.json(result);
}

export async function searchNews(req: Request, res: Response) {
  const query = req.query as unknown as NewsQueryInput;
  const result = await newsService.queryNews(query);
  res.json(result);
}

export async function getArticleById(req: Request, res: Response) {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const article = await newsService.getArticleById(id);
  if (!article) {
    throw new AppError("Article not found", 404);
  }
  res.json(article);
}

export async function getSources(_req: Request, res: Response) {
  const sources = await newsService.getSources();
  res.json({ sources });
}
