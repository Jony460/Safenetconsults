import { useRoute } from '@/lib/router';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { WhatWeDoPage } from '@/pages/WhatWeDoPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';

function renderPage(path: string) {
  if (path === '/') return <HomePage />;
  if (path.startsWith('/what-we-do')) return <WhatWeDoPage />;
  if (path.startsWith('/about')) return <AboutPage />;
  if (path.startsWith('/contact')) return <ContactPage />;
  return <HomePage />;
}

export default function App() {
  const { path } = useRoute();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar path={path} />
      <main className="flex-1">{renderPage(path)}</main>
      <Footer />
    </div>
  );
}
