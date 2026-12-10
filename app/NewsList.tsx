import type { NewsItem } from "./news-data";

function NewsEmphasis({ text }: { text: string }) {
  return text.split(/(QoEReasoner|DK-Root|SemiRoot|First Prize|passed Phase 1|IEEE INFOCOM|AAAI|accepted(?: for publication)?|granted)/g)
    .map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part);
}

export default function NewsList({ items }: { items: NewsItem[] }) {
  return (
    <ul className="home-news-list">
      {items.map((item) => (
        <li key={item.id}>
          <time dateTime={item.month}>{item.month.replace("-", ".")}</time>
          <span>{" "}{item.id.endsWith("accepted") ? "🎉 " : ""}<NewsEmphasis text={item.summary} />
            {item.title && <> <span className="news-paper-title">“<NewsEmphasis text={item.title} />”</span></>}
            {item.detail && <>{item.detail === "." ? "" : " "}<NewsEmphasis text={item.detail} /></>}
            {item.link && <> <a href={item.link.href} target="_blank" rel="noreferrer">[{item.link.label}]</a></>}
          </span>
        </li>
      ))}
    </ul>
  );
}

