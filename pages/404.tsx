import Layout from "../components/Layout";
import Link from "next/link";
import descriptions from "../content/descriptions.json";

export default function NotFound() {
  return (
    <Layout title="404 · Page not found" description={descriptions.notFound}>
      <div className="pt-[10vh]">
        <p className="font-mono text-sm text-[#685e49]">404 · Page not found</p>
        <h1>Works on my thread.</h1>
        <p>I swear it was there when I checked.</p>

        <ol
          aria-label="Race condition"
          className="my-8 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-y border-[#cbbd9f] py-5 font-mono text-xs sm:text-sm"
        >
          <li className="contents">
            <span className="text-[#685e49]">Thread A</span>
            <code>exists(page) → true</code>
          </li>
          <li className="contents">
            <span className="text-[#685e49]">Thread B</span>
            <code>delete(page)</code>
          </li>
          <li className="contents">
            <span className="text-[#685e49]">Thread A</span>
            <code>read(page) → ENOENT</code>
          </li>
        </ol>
        <Link href="/" className="font-sans text-sm">
          ← Back home
        </Link>
      </div>
    </Layout>
  );
}
