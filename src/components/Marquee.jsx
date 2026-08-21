import { roles } from "../lib/chapters";

export default function Marquee() {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {roles.map((r) => (
        <span key={r}>
          {r}
          <i className="star">✦</i>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {group}
        <div className="marquee__group">{roles.map((r) => (
          <span key={r}>
            {r}
            <i className="star">✦</i>
          </span>
        ))}</div>
      </div>
    </div>
  );
}
