export default function FoundlyIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      role="img"
      aria-label="Foundly"
      className={className}
    >
      <title>Foundly</title>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#4C1D95" />
      <path
        d="M9 8.5C9 7.67 9.67 7 10.5 7h5c.28 0 .5.22.5.5v1c0 .28-.22.5-.5.5H11v2h3.5c.28 0 .5.22.5.5v1c0 .28-.22.5-.5.5H11v3.5c0 .28-.22.5-.5.5h-1c-.28 0-.5-.22-.5-.5V8.5z"
        fill="white"
      />
    </svg>
  );
}
