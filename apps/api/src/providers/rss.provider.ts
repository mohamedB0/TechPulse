import Parser from "rss-parser";
import {
  createStableArticleId,
  deduplicateArticles,
  inferCategory,
  stripHtml,
} from "../modules/news/news.mapper.js";
import type { Article, ArticleCategory } from "../modules/news/news.types.js";
import { logger } from "../utils/logger.js";
import type { NewsProvider } from "./newsProvider.interface.js";

interface FeedConfig {
  sourceName: string;
  sourceUrl: string;
  feedUrl: string;
  defaultCategory: ArticleCategory;
  language: string;
}

const ALLOWLISTED_FEEDS: FeedConfig[] = [
  {
    sourceName: "Ars Technica",
    sourceUrl: "https://arstechnica.com",
    feedUrl: "https://feeds.arstechnica.com/arstechnica/technology-lab",
    defaultCategory: "software",
    language: "en",
  },
  {
    sourceName: "The Verge",
    sourceUrl: "https://www.theverge.com",
    feedUrl: "https://www.theverge.com/rss/index.xml",
    defaultCategory: "hardware",
    language: "en",
  },
  {
    sourceName: "Wired",
    sourceUrl: "https://www.wired.com",
    feedUrl: "https://www.wired.com/feed/rss",
    defaultCategory: "ai",
    language: "en",
  },
  {
    sourceName: "The Hacker News",
    sourceUrl: "https://thehackernews.com",
    feedUrl: "https://feeds.feedburner.com/TheHackersNews",
    defaultCategory: "cybersecurity",
    language: "en",
  },
  {
    sourceName: "IEEE Spectrum",
    sourceUrl: "https://spectrum.ieee.org",
    feedUrl: "https://spectrum.ieee.org/feeds/feed.rss",
    defaultCategory: "science",
    language: "en",
  },
];

interface MediaNode {
  $?: { url?: string; medium?: string };
}

type CustomFeedItem = {
  mediaContent?: MediaNode | MediaNode[];
  mediaThumbnail?: MediaNode | MediaNode[];
  mediaGroup?: {
    "media:content"?: MediaNode | MediaNode[];
    "media:thumbnail"?: MediaNode | MediaNode[];
  };
  enclosure?: { url?: string; type?: string };
  content?: string;
  contentEncoded?: string;
  summary?: string;
};

function pickMediaUrl(node?: MediaNode | MediaNode[]): string | null {
  if (!node) return null;
  const list = Array.isArray(node) ? node : [node];
  for (const entry of list) {
    const url = entry?.$?.url;
    if (url && /^https?:\/\//i.test(url)) {
      return url;
    }
  }
  return null;
}

function extractImgFromHtml(html?: string): string | null {
  if (!html) return null;
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (!match?.[1]) return null;
  const url = match[1].replace(/&amp;/g, "&").trim();
  if (!/^https?:\/\//i.test(url)) return null;
  // Skip common 1x1 tracking pixels
  if (/pixel|beacon|feedburner|doubleclick|1x1/i.test(url)) return null;
  return url;
}

function extractImageUrl(item: CustomFeedItem): string | null {
  if (
    item.enclosure?.url &&
    /^https?:\/\//i.test(item.enclosure.url) &&
    (!item.enclosure.type || item.enclosure.type.startsWith("image/"))
  ) {
    return item.enclosure.url;
  }

  return (
    pickMediaUrl(item.mediaContent) ||
    pickMediaUrl(item.mediaThumbnail) ||
    pickMediaUrl(item.mediaGroup?.["media:content"]) ||
    pickMediaUrl(item.mediaGroup?.["media:thumbnail"]) ||
    extractImgFromHtml(item.contentEncoded) ||
    extractImgFromHtml(item.content) ||
    extractImgFromHtml(item.summary) ||
    null
  );
}

export class RssNewsProvider implements NewsProvider {
  readonly name = "rss";
  private readonly parser: Parser<Record<string, unknown>, CustomFeedItem>;

  constructor() {
    this.parser = new Parser({
      timeout: 6000,
      headers: {
        "User-Agent": "TechPulse/0.1 (+https://github.com/techpulse)",
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
      },
      customFields: {
        item: [
          ["media:content", "mediaContent"],
          ["media:thumbnail", "mediaThumbnail"],
          ["media:group", "mediaGroup"],
          ["content:encoded", "contentEncoded"],
        ],
      },
    });
  }

  async fetchLatest(): Promise<Article[]> {
    const results = await Promise.allSettled(
      ALLOWLISTED_FEEDS.map((feed) => this.fetchSingleFeed(feed))
    );

    const articles: Article[] = [];
    for (const result of results) {
      if (result.status === "fulfilled") {
        articles.push(...result.value);
      } else {
        logger.warn("RSS feed fetch failed", result.reason);
      }
    }

    return deduplicateArticles(articles);
  }

  private async fetchSingleFeed(feed: FeedConfig): Promise<Article[]> {
    const parsed = await this.parser.parseURL(feed.feedUrl);
    const items = parsed.items ?? [];

    return items
      .filter((item) => Boolean(item.title && item.link))
      .slice(0, 12)
      .map((item) => {
        const title = item.title!.trim();
        const articleUrl = item.link!.trim();
        const description = stripHtml(item.contentSnippet || item.contentEncoded || item.content);
        const imageUrl = extractImageUrl(item);

        const publishedAt = item.isoDate || item.pubDate || new Date().toISOString();
        const category = inferCategory(`${title} ${description ?? ""}`, feed.defaultCategory);

        return {
          id: createStableArticleId(articleUrl),
          title,
          description,
          imageUrl,
          sourceName: feed.sourceName,
          sourceUrl: feed.sourceUrl,
          articleUrl,
          publishedAt: new Date(publishedAt).toISOString(),
          category,
          language: feed.language,
          tags: Array.isArray(item.categories) ? item.categories.slice(0, 4) : undefined,
        };
      });
  }
}
