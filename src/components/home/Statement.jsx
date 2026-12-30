const wordsPerStep = 3;

/** Large paragraph that darkens step by step as it moves up the screen (`statement-step` in globals.css). */
export default function Statement({ children, className = '' }) {
  const words = children.split(' ');
  const steps = [];
  for (let i = 0; i < words.length; i += wordsPerStep) steps.push(words.slice(i, i + wordsPerStep).join(' '));
  return (
    <p className={`statement-track ${className}`}>
      {steps.map((text, i) => (
        <span key={i} className="statement-step" style={{ '--from': ((i / steps.length) * 0.85).toFixed(3) }}>{text} </span>
      ))}
    </p>
  );
}
