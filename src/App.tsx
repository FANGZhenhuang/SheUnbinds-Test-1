import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecentEvents from './components/RecentEvents';
import Mission from './components/Mission';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-page relative">
      {/* Background Image Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="https://sheunbinds-1401308004.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Website/Navbar/Background-color.png" 
          alt="Page Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <RecentEvents />
          <Mission />
        </main>
        
        <footer className="py-12 px-6 text-center text-xs text-brand-green/50 border-t border-brand-green/10">
          <p>© {new Date().getFullYear()} She Unbinds. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
