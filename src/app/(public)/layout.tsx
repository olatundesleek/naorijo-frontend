import { cookies } from 'next/headers';

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const theme = (await cookies()).get('naorijo-theme')?.value;
  const isDark = theme !== 'light';

  return (
    <div
      data-public-theme-root
      className={`min-h-screen bg-background text-foreground ${isDark ? 'dark' : ''}`}
    >
      {children}
    </div>
  );
}
