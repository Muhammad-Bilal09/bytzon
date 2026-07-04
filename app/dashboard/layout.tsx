import '../globals.css';

export const metadata = {
  title: 'Bytzon Dashboard',
  description: 'Admin dashboard for managing blog posts and contact submissions',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}