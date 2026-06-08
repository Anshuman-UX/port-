"use client";

export default function PageWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`page-enter min-h-[calc(100vh-48px)] px-6 md:px-16 max-w-7xl mx-auto w-full py-16 md:py-24 ${className}`}
    >
      {children}
    </div>
  );
}
