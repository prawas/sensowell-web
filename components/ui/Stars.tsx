export function Stars() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-stars-small animate-drift motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-stars-big animate-twinkle motion-reduce:animate-none"
      />
    </>

  );
}