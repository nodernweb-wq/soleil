// *word* → pale-blue italic · ~word~ → gold italic · \n → line break
export default function Rich({ s = "" }) {
  return s.split(/(\*[^*]+\*|~[^~]+~|\n)/).map((p, i) => {
    if (p === "\n") return <br key={i} />;
    if (p.startsWith("*")) return <em key={i} className="acc">{p.slice(1, -1)}</em>;
    if (p.startsWith("~")) return <em key={i} className="acc-g">{p.slice(1, -1)}</em>;
    return p;
  });
}
