import { PubMedArticle, PubMedSearchResult } from "./types";
import { XMLParser } from "fast-xml-parser";

const EUTILS_BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";
const PUBMED_EMAIL = process.env.PUBMED_EMAIL || "";

const cache = new Map<string, { data: PubMedSearchResult; timestamp: number }>();
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

let lastRequestTime = 0;
const MIN_INTERVAL = 340; // 3 req/sec limit

async function rateLimitedFetch(url: string): Promise<Response> {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < MIN_INTERVAL) {
    await new Promise((r) => setTimeout(r, MIN_INTERVAL - elapsed));
  }
  lastRequestTime = Date.now();
  return fetch(url);
}

export function buildCompoundQuery(compoundNameEn: string): string {
  return `"${compoundNameEn}"[Title] AND cancer[Title/Abstract]`;
}

export async function searchPubMed(
  query: string,
  maxResults: number = 10
): Promise<PubMedSearchResult> {
  // Check cache
  const cached = cache.get(query);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    // Step 1: esearch
    const searchUrl = `${EUTILS_BASE}/esearch.fcgi?db=pubmed&term=${encodeURIComponent(query)}&retmax=${maxResults}&retmode=json&sort=date&tool=naturecure&email=${encodeURIComponent(PUBMED_EMAIL)}`;
    const searchRes = await rateLimitedFetch(searchUrl);
    const searchData = await searchRes.json();
    const pmids: string[] = searchData?.esearchresult?.idlist || [];

    if (pmids.length === 0) {
      const result: PubMedSearchResult = { query, articles: [], total: 0 };
      cache.set(query, { data: result, timestamp: Date.now() });
      return result;
    }

    // Step 2: efetch
    const fetchUrl = `${EUTILS_BASE}/efetch.fcgi?db=pubmed&id=${pmids.join(",")}&retmode=xml&rettype=abstract&tool=naturecure&email=${encodeURIComponent(PUBMED_EMAIL)}`;
    const fetchRes = await rateLimitedFetch(fetchUrl);
    const xmlText = await fetchRes.text();

    const parser = new XMLParser({
      ignoreAttributes: false,
      isArray: (name) =>
        ["PubmedArticle", "Author", "AbstractText"].includes(name),
    });
    const parsed = parser.parse(xmlText);

    const articles: PubMedArticle[] = [];
    const pubmedArticles =
      parsed?.PubmedArticleSet?.PubmedArticle || [];

    for (const article of pubmedArticles) {
      const medline = article?.MedlineCitation;
      const articleData = medline?.Article;
      if (!articleData) continue;

      const pmid = String(medline?.PMID?.["#text"] || medline?.PMID || "");

      const title = typeof articleData.ArticleTitle === "string"
        ? articleData.ArticleTitle
        : articleData.ArticleTitle?.["#text"] || "";

      const authors: string[] = [];
      const authorList = articleData?.AuthorList?.Author || [];
      for (const a of authorList.slice(0, 3)) {
        const lastName = a.LastName || "";
        const initials = a.Initials || "";
        if (lastName) authors.push(`${lastName} ${initials}`.trim());
      }
      if (authorList.length > 3) authors.push("et al.");

      const journal =
        articleData?.Journal?.Title ||
        articleData?.Journal?.ISOAbbreviation ||
        "";
      const year =
        String(
          articleData?.Journal?.JournalIssue?.PubDate?.Year ||
            articleData?.Journal?.JournalIssue?.PubDate?.MedlineDate ||
            ""
        );

      const abstractTexts = articleData?.Abstract?.AbstractText || [];
      const abstract = Array.isArray(abstractTexts)
        ? abstractTexts
            .map((t: string | { "#text": string }) =>
              typeof t === "string" ? t : t?.["#text"] || ""
            )
            .join(" ")
        : typeof abstractTexts === "string"
          ? abstractTexts
          : "";

      let doi = "";
      const idList = article?.PubmedData?.ArticleIdList?.ArticleId;
      if (Array.isArray(idList)) {
        const doiEntry = idList.find(
          (entry: { "@_IdType"?: string }) => entry?.["@_IdType"] === "doi"
        );
        doi = doiEntry?.["#text"] || "";
      }

      articles.push({
        pmid,
        title,
        authors,
        journal,
        year,
        abstract,
        doi,
        url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
      });
    }

    const result: PubMedSearchResult = {
      query,
      articles,
      total: parseInt(searchData?.esearchresult?.count || "0", 10),
    };

    cache.set(query, { data: result, timestamp: Date.now() });
    return result;
  } catch (error) {
    console.error("PubMed search error:", error);
    return { query, articles: [], total: 0 };
  }
}
