/* Photo if `image` is set in site.json (files go in /public/images), otherwise a layered illustration. */
const GREENS = ["#2D6A4F", "#3B8258", "#4C9A67", "#5DB278", "#74C69D"];
const MIX = ["#FFD166", "#E63946", "#F77F00", "#FAF6EE"];
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0);
const f = (n) => Number(n.toFixed(2));

export default function BowlArt({ bowl, className = "" }) {
  if (bowl.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={bowl.image} alt={bowl.name} loading="lazy" className={`rounded-full object-cover ${className}`} />;
  }
  const h = hash(bowl.id);
  const leaves = Array.from({ length: 16 }, (_, i) => {
    const a = i * 2.4 + (h % 7), r = 12 + (i % 5) * 5.5;
    return { x: f(50 + Math.cos(a) * r), y: f(50 + Math.sin(a) * r), rot: f((a * 57) % 180), c: GREENS[i % 5] };
  });
  const tops = Array.from({ length: 18 }, (_, i) => {
    const a = i * 2.399 + (h % 11), r = 5 + Math.sqrt(i) * 7.2;
    return { x: f(50 + Math.cos(a) * r), y: f(50 + Math.sin(a) * r), c: i % 3 === 0 ? bowl.color : MIX[i % 4], sq: i % 4 === 0 };
  });
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={bowl.name} className={className}>
      <circle cx="52" cy="54" r="45" fill="#133A26" opacity=".16" />
      <circle cx="50" cy="50" r="46" fill="#C99E6E" stroke="#9B6E41" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="42" fill="#E3CCA9" />
      <circle cx="50" cy="50" r="38" fill="#214E34" />
      {leaves.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx="9" ry="5" fill={l.c} transform={`rotate(${l.rot} ${l.x} ${l.y})`} />)}
      {tops.map((t, i) => t.sq
        ? <rect key={i} x={t.x - 3} y={t.y - 3} width="6" height="6" rx="1.4" fill={t.c} transform={`rotate(${i * 20} ${t.x} ${t.y})`} />
        : <circle key={i} cx={t.x} cy={t.y} r="3.2" fill={t.c} />)}
      <circle cx="80" cy="80" r="10" fill="#FAF6EE" stroke="#DDD4C3" />
      <circle cx="80" cy="80" r="7" fill={bowl.color} opacity=".85" />
    </svg>
  );
}
