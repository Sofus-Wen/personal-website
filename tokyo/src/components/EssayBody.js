/* Renders an essay's blocks in order: paragraphs, small headings, pulled quotes, and bullet
   lists whose items can open with a bold lead. */
export default function EssayBody({ body }) {
  return (
    <div className="essay">
      {body.map((block, i) => {
        if (block.h) return <h3 key={i}>{block.h}</h3>;
        if (block.q) return <blockquote key={i}>{block.q}</blockquote>;
        if (block.p) return <p key={i}>{block.p}</p>;
        if (block.ul) {
          return (
            <ul key={i}>
              {block.ul.map((item, j) => (
                <li key={j}>
                  {typeof item === "string" ? (
                    item
                  ) : (
                    <>
                      <strong>{item.lead}</strong> {item.text}
                    </>
                  )}
                </li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
}
