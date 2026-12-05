import type { Article, ViewMode } from "../../types/article";
import { ArticleCard } from "./ArticleCard";
import { ArticleListItem } from "./ArticleListItem";

interface ArticleGridProps {
  articles: Article[];
  viewMode?: ViewMode;
}

export function ArticleGrid({ articles, viewMode = "grid" }: ArticleGridProps) {
  if (viewMode === "list") {
    return (
      <div className="flex flex-col gap-4">
        {articles.map((article) => (
          <ArticleListItem key={article.id} article={article} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
