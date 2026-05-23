import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
  <svg
    className={cn("text-primary", className)}
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Zakat Calculator Logo"
  >
    <path
      d="M16 2.66663C8.63636 2.66663 2.66667 8.63632 2.66667 16C2.66667 23.3636 8.63636 29.3333 16 29.3333C23.3636 29.3333 29.3333 23.3636 29.3333 16C29.3333 8.63632 23.3636 2.66663 16 2.66663Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.444 10.6667L19.5551 19.3333"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.6667 19.3333C11.6444 19.3333 12.4444 18.5333 12.4444 17.5555C12.4444 16.5778 11.6444 15.7778 10.6667 15.7778C9.68889 15.7778 8.88889 16.5778 8.88889 17.5555C8.88889 18.5333 9.68889 19.3333 10.6667 19.3333Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21.3333 14.2222C22.3111 14.2222 23.1111 13.4222 23.1111 12.4444C23.1111 11.4667 22.3111 10.6667 21.3333 10.6667C20.3556 10.6667 19.5556 11.4667 19.5556 12.4444C19.5556 13.4222 20.3556 14.2222 21.3333 14.2222Z"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
