export default function TypingIndicator() {
  return (
    <div className="flex items-center space-x-1 py-1" aria-label="Typing">
      <div
        className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70"
        style={{ animationDelay: "0.15s" }}
      />
      <div
        className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/70"
        style={{ animationDelay: "0.3s" }}
      />
    </div>
  );
}
