export function Blobs({ variant = "a" }: { variant?: "a" | "b" }) {
  if (variant === "b") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="blob blob-b absolute -bottom-24 left-[8%] h-72 w-72 bg-signal/10" />
        <div className="blob blob-a absolute -top-16 right-[10%] h-64 w-64 bg-accent/10" />
      </div>
    );
  }
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="blob blob-a absolute -top-20 left-[12%] h-80 w-80 bg-accent/10" />
      <div className="blob blob-b absolute bottom-[-4rem] right-[8%] h-72 w-72 bg-signal/10" />
    </div>
  );
}
