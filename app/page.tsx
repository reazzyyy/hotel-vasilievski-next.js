import Image from 'next/image';
import styles from './page.module.css';

type Article = {
  id: number;
  title: string;
  description?: string;
};

async function getArticles(): Promise<Article[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) {
    return [];
  }

  try {
    const res = await fetch(`${baseUrl}/articles`, { next: { revalidate: 60 } });
    if (!res.ok) {
      return [];
    }
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const articles = await getArticles();

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image className={styles.logo} src="/next.svg" alt="Next.js logo" width={100} height={20} priority />
        <div className={styles.intro}>
          <h1>фывфывфыв Bitrix REST + Next.js стартовый экран</h1>
          <p>
            Данные статей приходят с Bitrix REST. Переменная окружения <code>NEXT_PUBLIC_API_URL</code> должна быть
            настроена.
          </p>
          {articles.length === 0 ? (
            <p>Нет данных для отображения. Проверьте API или токен.</p>
          ) : (
            <ul className={styles.list}>
              {articles.map((article) => (
                <li key={article.id}>
                  <strong>{article.title}</strong>
                  {article.description ? ` — ${article.description}` : null}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image className={styles.logo} src="/vercel.svg" alt="Vercel logomark" width={16} height={16} />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
