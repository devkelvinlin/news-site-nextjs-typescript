import sql, { Statement } from "better-sqlite3";

import { NewsType } from "@/dummy-news";

const db = sql("data.db");

function preparedTyped(query: string): Statement {
  return db.prepare(query);
}

export function getAllNews(): NewsType[] {
  const stmt = preparedTyped("SELECT * FROM news");
  return stmt.all() as NewsType[];
}

export async function getNewsItem(slug: string) {
  const newsItem = db.prepare("SELECT * FROM news WHERE slug = ?").get(slug);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return newsItem as NewsType;
}

export async function getLatestNews() {
  const latestNews = db
    .prepare("SELECT * FROM news ORDER BY date DESC LIMIT 3")
    .all();
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return latestNews as NewsType[];
}

export async function getAvailableNewsYears(): Promise<string[]> {
  const years = db
    .prepare("SELECT DISTINCT strftime('%Y', date) as year FROM news")
    .all() as { year: string }[];

  const yearStrings = years.map((year) => year.year);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return yearStrings;
}

export function getAvailableNewsMonths(year: string): string[] {
  const months = db
    .prepare(
      "SELECT DISTINCT strftime('%m', date) as month FROM news WHERE strftime('%Y', date) = ?"
    )
    .all(year) as { month: string }[];

  return months.map((month) => month.month);
}

export async function getNewsForYear(year: string) {
  const news = db
    .prepare(
      "SELECT * FROM news WHERE strftime('%Y', date) = ? ORDER BY date DESC"
    )
    .all(year);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return news;
}

export async function getNewsForYearAndMonth(year: string, month: string) {
  const news = db
    .prepare(
      "SELECT * FROM news WHERE strftime('%Y', date) = ? AND strftime('%m', date) = ? ORDER BY date DESC"
    )
    .all(year, month);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return news;
}

// export function getAllNews(): NewsType[] {
//   // return DUMMY_NEWS;
//   // const news = db.prepare("SELECT * FROM news").all();
//   return preparedTyped<NewsType>("SELECT * FROM news").all();
// }

// export function getLatestNews() {
//   return DUMMY_NEWS.slice(0, 3);
// }

// export function getAvailableNewsYears() {
//   return DUMMY_NEWS.reduce((years: number[], news) => {
//     const year = new Date(news.date).getFullYear();
//     if (!years.includes(year)) {
//       years.push(year);
//     }
//     return years;
//   }, []).sort((a, b) => b - a);
// }

// export function getAvailableNewsMonths(year: string) {
//   return DUMMY_NEWS.reduce((months: number[], news) => {
//     const newsYear = new Date(news.date).getFullYear();
//     if (newsYear === +year) {
//       const month = new Date(news.date).getMonth();
//       if (!months.includes(month)) {
//         months.push(month + 1);
//       }
//     }
//     return months;
//   }, []).sort((a, b) => b - a);
// }

// export function getNewsForYear(year: string) {
//   return DUMMY_NEWS.filter(
//     (news) => new Date(news.date).getFullYear() === +year
//   );
// }

// export function getNewsForYearAndMonth(year: string, month: string) {
//   return DUMMY_NEWS.filter((news) => {
//     const newsYear = new Date(news.date).getFullYear();
//     const newsMonth = new Date(news.date).getMonth() + 1;
//     return newsYear === +year && newsMonth === +month;
//   });
// }
