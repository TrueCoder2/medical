/** Shows text, highlighting any [missing fact] so it is easy to spot and fill in. */
export default function Text({ children }) {
  if (typeof children !== 'string' || !children.includes('[')) return children;
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? (
      <mark
        key={i}
        className="rounded-md bg-tint-amber box-decoration-clone px-1.5 py-0.5 font-medium text-ink outline-1 -outline-offset-1 outline-accent outline-dashed"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
