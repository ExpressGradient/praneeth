import Layout from "../components/Layout";
import path from "path";
import Markdoc from "@markdoc/markdoc";
import { readMarkdown } from "@/lib/markdown";

import books from "@/content/bookshelf.json";
import Writing from "@/components/Writing";
import { getWriting } from "@/lib/writing";

interface HomeProps {
  posts: ReturnType<typeof getWriting>;
  about: string;
  description: string | null;
}

export default function Home({ about, description, posts }: HomeProps) {
  return (
    <Layout description={description}>
      <h1>Diddigam Sai Praneeth</h1>
      <p className="tag">friendly systems unc.</p>
      <div className="bio" dangerouslySetInnerHTML={{ __html: about }} />
      <section id="writing">
        <h2>Writing</h2>
        <Writing posts={posts} />
      </section>
      {books.length > 0 && (
        <section id="bookshelf">
          <h2>Bookshelf</h2>
          <ul>
            {books.map(({ title, author, status }) => (
              <li className="entry" key={title + ":" + author}>
                <span>
                  <cite>{title}</cite> by {author}
                </span>
                <span className="book-status">{status}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <footer>
        <h2>Say hello</h2>
        <p>
          Send me your strangest concurrency bug or tell me what you thought of
          the last F1 race.
        </p>
        <nav aria-label="Contact">
          <a href="mailto:hi@saipraneeth.in">hi@saipraneeth.in</a>
          <a href="https://github.com/ExpressGradient">GitHub</a>
          <a href="https://x.com/ExpressGradient">X</a>
        </nav>
      </footer>
    </Layout>
  );
}

export async function getStaticProps() {
  const aboutPath = path.join(process.cwd(), "content", "about.md");
  const { content, description } = readMarkdown(aboutPath);

  const ast = Markdoc.parse(content);
  const transformedContent = Markdoc.transform(ast);
  const htmlContent = Markdoc.renderers.html(transformedContent);

  return {
    props: {
      about: htmlContent,
      posts: getWriting(),
      description,
    },
  };
}
