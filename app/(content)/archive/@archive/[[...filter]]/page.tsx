import NewsList from "@/components/news-list";
import { NewsType } from "@/dummy-news";
import {
  getAvailableNewsMonths,
  getAvailableNewsYears,
  getNewsForYear,
  getNewsForYearAndMonth,
} from "@/lib/news";
import Link from "next/link";
import { Suspense } from "react";

type FilteredType = {
  year: string | undefined;
  month: string | undefined;
};

async function FilterHeader({ year, month }: FilteredType) {
  const availableYears = await getAvailableNewsYears();
  let links = availableYears as string[];

  if (
    (year && !availableYears.includes(year)) ||
    (year && month && !getAvailableNewsMonths(year).includes(month))
  ) {
    throw new Error("Invalid filter.");
  }

  if (year && !month) {
    links = getAvailableNewsMonths(year);
  }

  if (year && month) {
    links = [];
  }

  return (
    <header id="archive-header">
      <nav>
        <ul>
          {links.map((link) => {
            const href = year ? `/archive/${year}/${link}` : `/archive/${link}`;

            return (
              <li key={link}>
                <Link href={href}>{link}</Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

async function FilteredNews({ year, month }: FilteredType) {
  let news;

  if (year && !month) {
    news = (await getNewsForYear(year)) as NewsType[];
  } else if (year && month) {
    news = (await getNewsForYearAndMonth(year, month)) as NewsType[];
  }

  let newsContent = <p>No news found for the selected period.</p>;

  if (news && news.length > 0) {
    newsContent = <NewsList news={news} />;
  }

  return newsContent;
}

type FilteredProps = {
  params: { filter: string[] | undefined };
};

export default async function FilteredNewsPage({ params }: FilteredProps) {
  const filter = params.filter;

  const selectedYear = filter?.[0];
  const selectedMonth = filter?.[1];

  return (
    <>
      <Suspense fallback={<p>Loading filter...</p>}>
        <FilterHeader year={selectedYear} month={selectedMonth} />
      </Suspense>
      <Suspense fallback={<p>Loading news...</p>}>
        <FilteredNews year={selectedYear} month={selectedMonth} />
      </Suspense>
    </>
  );
}
