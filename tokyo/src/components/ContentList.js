import Link from "./Link";

/* The inspiration list. One entry per piece: the title (linked when it has
   an href), a muted length, and optional notes underneath. Entries marked
   `loved` are set in the accent colour. */
export default function ContentList({ items }) {
  return (
    <div className="content-list">
      {items.map((item) => (
        <div className="content-item" key={item.key || item.name}>
          <p className={item.loved ? "line loved" : "line"}>
            {item.href ? <Link href={item.href}>{item.name}</Link> : item.name}
            {item.length ? <span className="meta">{` (${item.length})`}</span> : null}
          </p>
          {item.notes
            ? item.notes.map((note) => (
                <p className="note" key={note}>
                  {note}
                </p>
              ))
            : null}
        </div>
      ))}
    </div>
  );
}
