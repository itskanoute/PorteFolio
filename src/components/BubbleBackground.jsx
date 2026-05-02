export default function BubbleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <div
          key={i}
          className="bubble absolute bottom-[-120px] rounded-full bg-gradient-to-tr from-fuchsia-400/20 to-violet-600/20 blur-[1.5px] dark:from-fuchsia-500/10 dark:to-violet-500/10"
          style={{
            left: `${10 * (i + 1)}%`,
            width: `calc(30px + ${i * 10}px)`,
            height: `calc(30px + ${i * 10}px)`,
            animation: `bubbleUp 14s linear infinite`,
            animationDelay: `${-1.2 * (i + 1)}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes bubbleUp {
          0% { transform: translateY(0) scale(1); opacity: 0.18; }
          70% { opacity: 0.22; }
          100% { transform: translateY(-110vh) scale(1.12); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
