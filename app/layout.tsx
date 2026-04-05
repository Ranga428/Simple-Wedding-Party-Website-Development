import './globals.css';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export const metadata = {
  title: 'Emma & James | Wedding Celebration',
  description: 'Join us in celebrating our wedding in Tuscany, Italy.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans selection:bg-emerald-200 selection:text-emerald-900 bg-stone-50">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
