import { createBrowserRouter } from "react-router-dom";
import { PageContainer } from "../components/layout/PageContainer";
import { AboutPage } from "../pages/AboutPage";
import { ArticlePage } from "../pages/ArticlePage";
import { BookmarksPage } from "../pages/BookmarksPage";
import { CategoryPage } from "../pages/CategoryPage";
import { ExplorePage } from "../pages/ExplorePage";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { SearchPage } from "../pages/SearchPage";
import { SettingsPage } from "../pages/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PageContainer />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "explore", element: <ExplorePage /> },
      { path: "category/:slug", element: <CategoryPage /> },
      { path: "search", element: <SearchPage /> },
      { path: "article/:id", element: <ArticlePage /> },
      { path: "bookmarks", element: <BookmarksPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
