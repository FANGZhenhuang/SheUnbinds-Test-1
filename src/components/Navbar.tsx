import { Globe } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    "● Our Mission & Values",
    "● Our Cause - Unseen Realities",
    "● Luohu Vaginoplasty",
    "● Our Work",
    "● Our Journey & Updates",
    "● About us"
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-2 flex items-center justify-between bg-white/10 backdrop-blur-sm border-b border-white/5">
      <div className="flex items-center gap-8">
        <a href="/" className="flex items-center">
          <img 
            src="https://sheunbinds-1401308004.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Website/Navbar/logo.png" 
            alt="She Unbinds Logo" 
            className="h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>
        
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button 
              key={item} 
              className="text-[11px] font-medium text-brand-green hover:opacity-70 transition-opacity whitespace-nowrap"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-3 py-1 border border-brand-green rounded-full text-[10px] font-medium text-brand-green hover:bg-brand-green hover:text-white transition-all">
          Connect with us
        </button>
        <button className="p-1 text-brand-green hover:opacity-70 transition-opacity">
          <Globe size={18} />
        </button>
      </div>
    </nav>
  );
}
