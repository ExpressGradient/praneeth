import { ImageResponse } from "next/og";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { getBlogPosts } from "../lib/blog";
import { getLabPosts } from "../lib/lab";
import descriptions from "../content/descriptions.json";

const fonts = ["GeistSerif", "Geist", "GeistMono"].map((name) => ({
  name,
  data: readFileSync("scripts/fonts/" + name + "-Regular.ttf"),
}));
const paper =
  "data:image/jpeg;base64," +
  readFileSync("scripts/paper.jpg").toString("base64");
const author = "Diddigam Sai Praneeth";
const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function excerpt(text: string, limit: number) {
  const chars = Array.from(text.trim().replace(/\s+/g, " "));
  if (chars.length <= limit) return chars.join("");
  return (
    chars
      .slice(0, limit - 1)
      .join("")
      .replace(/\s+\S{0,16}$/, "") + "…"
  );
}

async function card(
  path: string,
  title: string,
  description?: string | null,
  date?: string,
) {
  title = excerpt(title, 135);
  const size =
    title.length <= 24
      ? 96
      : title.length <= 42
        ? 82
        : title.length <= 70
          ? 68
          : 54;
  const image = new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "76px 88px 62px",
        background: "radial-gradient(ellipse at center, #fcf4df, #f2e4c6)",
        color: "#30291f",
        fontFamily: "Geist",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={paper}
        width={1200}
        height={630}
        style={{ position: "absolute", top: 0, left: 0, opacity: 0.065 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          paddingBottom: 30,
        }}
      >
        <div
          style={{
            fontFamily: "GeistSerif",
            fontSize: size,
            letterSpacing: "-0.04em",
            lineHeight: 1.12,
            maxHeight: 300,
            overflow: "hidden",
            wordBreak: "break-word",
          }}
        >
          {title}
        </div>
        {description && (
          <div
            style={{
              fontSize: 32,
              color: "#675941",
              marginTop: 24,
              lineHeight: 1.35,
              maxHeight: 90,
              overflow: "hidden",
              wordBreak: "break-word",
            }}
          >
            {excerpt(description, 100)}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "2px solid #cbbd9f",
          paddingTop: 26,
          color: "#306145",
          fontSize: 28,
        }}
      >
        <span>{date ? author : "saipraneeth.in"}</span>
        {date && (
          <span
            style={{ fontFamily: "GeistMono", fontSize: 25, color: "#685e49" }}
          >
            {formatter.format(new Date(date))}
          </span>
        )}
      </div>
    </div>,
    { width: 1200, height: 630, fonts },
  );
  const file = "public/og/" + path + ".png";
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, new Uint8Array(await image.arrayBuffer()));
}
async function generate() {
  await card("home", author, "friendly systems unc.");
  await card("writing", "Writing", descriptions.blog);
  for (const [prefix, posts] of [
    ["blog", getBlogPosts()],
    ["lab", getLabPosts()],
  ] as const) {
    for (const post of posts)
      await card(
        prefix + "/" + post.slug,
        post.title,
        post.description,
        post.date,
      );
  }
}
await generate();
