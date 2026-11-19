import "../globals.css";

// The admin's own root layout. Public pages live under app/[lang]/ with a
// layout that sets the page language; the admin is English-only and private,
// so it sits outside that and needs its own <html>.
export const metadata = {
  title: "RentBolt Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
