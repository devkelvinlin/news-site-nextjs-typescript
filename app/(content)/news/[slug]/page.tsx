// import { DUMMY_NEWS } from "@/dummy-news";
import { NewsType } from "@/dummy-news";
import { getNewsItem } from "@/lib/news";
import Link from "next/link";
import { notFound } from "next/navigation";

type NewsDetailsProps = {
  params: { slug: string };
};

export default async function NewsDetailPage({ params }: NewsDetailsProps) {
  const newsSlug = params.slug;
  // const newsItem = DUMMY_NEWS.find((newsItem) => newsItem.slug === newsSlug);

  const newsItem = (await getNewsItem(newsSlug)) as NewsType;

  if (newsItem === undefined) notFound();

  return (
    <article className="news-article">
      <header>
        <Link href={`/news/${newsItem.slug}/image`}>
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </Link>
        <h1>{newsItem.title}</h1>
        <time dateTime={newsItem.date}>{newsItem.date}</time>
      </header>
      <p>{newsItem.content}</p>;
    </article>
  );
}
