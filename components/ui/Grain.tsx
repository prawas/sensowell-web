// Fine grain over a background, like good paper. Put it inside a "relative", "absolute"
// or "sticky" parent, before the content. "light" turns the dark dots into light ones,
// for the dark footer.
export function Grain({ light = false }: { light?: boolean }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-noise ${light ? "opacity-20 invert" : "opacity-12"}`} />;
}
