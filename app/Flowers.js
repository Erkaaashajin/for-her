// flower = 5 circles and a yellow one in the middle
function Flower({ color }) {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60">
      <circle cx="30" cy="16" r="12" fill={color} />
      <circle cx="44" cy="26" r="12" fill={color} />
      <circle cx="39" cy="43" r="12" fill={color} />
      <circle cx="21" cy="43" r="12" fill={color} />
      <circle cx="16" cy="26" r="12" fill={color} />
      <circle cx="30" cy="31" r="9" fill="#b8954f" />
    </svg>
  );
}

export default function Flowers() {
  return (
    <div className="flowers">
      <Flower color="#c9a9a0" />
      <Flower color="#7d2530" />
      <Flower color="#a8535a" />
    </div>
  );
}
