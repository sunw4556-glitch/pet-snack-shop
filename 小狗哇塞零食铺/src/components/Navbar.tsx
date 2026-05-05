import { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { totalItems, setIsCartOpen } = useCart();

  const navLinks = [
    { id: 'hero', name: '首页' },
    { id: 'shop', name: '美味零食' },
    { id: 'features', name: '成分说' },
    { id: 'about', name: '关于我们' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md px-6 md:px-12 h-24 flex justify-between items-center" id="main-nav">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <div className="w-5 h-5 bg-white rounded-full"></div>
        </div>
        <span className="text-2xl font-black tracking-tight text-dark">小狗哇塞零食铺</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-black">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setActiveSection(link.id)}
            className={`transition-colors ${activeSection === link.id ? 'text-primary' : 'text-dark hover:text-primary'}`}
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-4">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative w-12 h-12 bg-white border-4 border-dark rounded-2xl flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-all group"
        >
          <ShoppingBag size={20} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-black w-6 h-6 rounded-full border-2 border-dark flex items-center justify-center pulse">
              {totalItems}
            </span>
          )}
        </button>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="px-6 py-2 bg-dark text-white rounded-full font-bold text-sm hover:opacity-90 transition-all"
        >
          立即购买
        </button>
      </div>

      {/* Mobile Toggle */}
      <div className="flex items-center gap-4 md:hidden">
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative text-dark"
        >
          <ShoppingBag />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-[8px] text-white font-black w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
        <button className="text-primary" onClick={() => setIsOpen(!isOpen)} id="mobile-menu-toggle">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-bg border-b-4 border-dark p-6 flex flex-col gap-6 text-center font-black"
          >
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={`#${link.id}`} 
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection(link.id);
                }}
                className={activeSection === link.id ? 'text-primary' : 'text-dark'}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => { setIsOpen(false); setIsCartOpen(true); }}
              className="bg-dark text-white p-4 rounded-xl flex justify-center items-center gap-2"
            >
              <ShoppingBag size={20} />
              <span>立即去抢购</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
