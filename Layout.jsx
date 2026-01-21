import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Compass, Heart, Ship } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Home', label: 'Explorar', icon: Compass },
  { name: 'Routes', label: 'Fluvial', icon: Ship },
  { name: 'Favorites', label: 'Favoritos', icon: Heart },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  
  // Hide nav on details page
  const hideNav = currentPageName === 'PlaceDetails';

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        :root {
          --color-primary: #00A859;
          --color-secondary: #F2994A;
        }
        
        /* Hide scrollbar for category filter */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom animations */
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        /* Fix for leaflet map */
        .leaflet-container {
          z-index: 1;
        }
      `}</style>
      
      {/* Main Content */}
      <main className={hideNav ? '' : 'pb-20'}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {!hideNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 z-50">
          <div className="max-w-lg mx-auto flex items-center justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPageName === item.name;
              
              return (
                <Link
                  key={item.name}
                  to={createPageUrl(item.name)}
                  className="flex flex-col items-center py-2 px-4 relative"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -top-2 w-12 h-1 bg-emerald-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                  
                  <div className={`
                    p-2 rounded-xl transition-all duration-200
                    ${isActive ? 'bg-emerald-100' : ''}
                  `}>
                    <Icon 
                      className={`w-6 h-6 transition-colors ${
                        isActive ? 'text-emerald-600' : 'text-gray-400'
                      }`}
                    />
                  </div>
                  
                  <span className={`
                    text-xs mt-1 font-medium transition-colors
                    ${isActive ? 'text-emerald-600' : 'text-gray-400'}
                  `}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}