import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import StoryModal from './components/StoryModal';
import { motion, AnimatePresence } from 'motion/react';
import { CartProvider } from './context/CartContext';
import React from 'react';

const products = [
  {
    id: 1,
    name: "有机烘干红薯片",
    price: "¥12.00",
    category: "磨牙零食",
    image: "https://images.unsplash.com/photo-1589924691106-073b19f5538d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "农场散养鸡肉干",
    price: "¥18.00",
    category: "高蛋白肉干",
    image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "阿拉斯加野生三文鱼",
    price: "¥22.00",
    category: "深海脆脆",
    image: "https://images.unsplash.com/photo-1544136528-7685a3c2602a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "草饲牛肝能量块",
    price: "¥15.00",
    category: "营养补给",
    image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "深海鳕鱼皮脆",
    price: "¥19.00",
    category: "美毛必备",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "低脂磨牙袋鼠肉",
    price: "¥28.00",
    category: "低敏肉食",
    image: "https://images.unsplash.com/photo-1591768793355-74d7c5064e43?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    name: "冻干鹌鹑蛋",
    price: "¥25.00",
    category: "能量奖励",
    image: "https://images.unsplash.com/photo-1484557918186-7b4e571d4452?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 8,
    name: "蛋黄肉松小饼",
    price: "¥16.00",
    category: "手工烘焙",
    image: "https://images.unsplash.com/photo-1554613313-9426f8661642?auto=format&fit=crop&q=80&w=800"
  }
];

export default function App() {
  const [showAllTreats, setShowAllTreats] = React.useState(false);
  const [isStoryOpen, setIsStoryOpen] = React.useState(false);
  const bestSellers = products.slice(0, 4);
  const allTreats = products;
  return (
    <CartProvider>
      <main className="min-h-screen bg-bg">
        <Navbar />
        <Hero onOpenStory={() => setIsStoryOpen(true)} />
        <Features />
        
        {/* Best Sellers Section */}
        <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 scroll-mt-24" id="shop">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-primary font-black tracking-widest uppercase text-sm mb-4 block">明星单品</span>
              <h2 className="text-5xl md:text-6xl text-dark leading-tight">
                毛孩子最爱的 <br />
                <span className="text-primary">人气爆款</span>
              </h2>
            </div>
            <button 
              onClick={() => setShowAllTreats(!showAllTreats)}
              className="text-dark font-black border-b-4 border-dark pb-1 hover:text-primary hover:border-primary transition-all text-decoration-none"
            >
              {showAllTreats ? '收起全部零食 ↑' : '查看全部零食 ↓'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard {...product} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Collapsible All Treats Section */}
        <AnimatePresence>
          {showAllTreats && (
            <motion.section 
              id="all-treats"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="overflow-hidden bg-white scroll-mt-24 border-y-4 border-dark/5"
            >
              <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-black text-dark mb-4">全宇宙美味清单</h2>
                  <p className="text-muted max-w-lg mx-auto">汇集全球严选高端食材，为毛孩子提供全方位的营养补给与能量奖赏。</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {allTreats.map((product, index) => (
                    <motion.div
                      key={`all-${product.id}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (index % 4) * 0.05 }}
                    >
                      <ProductCard {...product} />
                    </motion.div>
                  ))}
                </div>
                <div className="mt-16 text-center">
                  <button 
                    onClick={() => {
                      setShowAllTreats(false);
                      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-dark text-white px-10 py-4 rounded-2xl font-black hover:bg-primary transition-all"
                  >
                    收起美味清单
                  </button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Philosophy Section */}
        <section id="about" className="py-24 bg-dark rounded-[4rem] mx-6 md:mx-12 my-12 overflow-hidden relative border-8 border-primary/20 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden lg:block relative"
            >
              <div className="aspect-square bg-white/5 p-4 rounded-full border-4 border-dashed border-white/20 animate-[spin_20s_linear_infinite]">
                <img 
                  src="https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&q=80&w=800" 
                  alt="Natural ingredients" 
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/2 left-0 -translate-x-12 -translate-y-12 w-32 h-32 bg-primary rounded-full flex items-center justify-center p-4 text-center font-black text-sm leading-tight text-white shadow-xl">
                100%<br/>全肉源
              </div>
            </motion.div>

            <div>
              <h2 className="text-5xl md:text-6xl mb-8 leading-tight">
                每一口都是 <br />
                <span className="text-primary">真实的承诺</span>
              </h2>
              <div className="space-y-6 text-white/80 text-lg font-medium leading-relaxed">
                <p>
                  我们相信诚实是最好的配方。这就是为什么我们清楚地标明每一种成分及其来源，没有任何隐藏。
                </p>
                <p>
                  在人类级标准的厨房中制作，采用传统的低温慢火烘焙技术，锁住大自然原本的营养与诱人风味。
                </p>
                <button 
                  onClick={() => setIsStoryOpen(true)}
                  className="bg-primary text-white px-10 py-5 rounded-2xl font-black hover:bg-secondary hover:text-dark transition-all mt-6 shadow-lg shadow-primary/30"
                >
                  了解更多品牌故事
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability Promise */}
        <section id="sustainability" className="py-24 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl text-dark mb-8">对毛孩子好，对地球也要好。</h2>
            <p className="text-muted mb-12 font-medium">
              每一袋趣食零食都在支持可持续农业。我们致力于减少碳足迹，为毛孩子和我们共同的家园创造更美好的未来。
            </p>
            <div className="flex flex-wrap justify-center gap-12">
              <div className="flex flex-col items-center">
                <span className="text-5xl font-black text-primary mb-2">50k+</span>
                <span className="text-xs uppercase tracking-widest font-black opacity-50">已种下的小树</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-5xl font-black text-accent mb-2">100%</span>
                <span className="text-xs uppercase tracking-widest font-black opacity-50">塑料足迹中和</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-5xl font-black text-secondary mb-2">零</span>
                <span className="text-xs uppercase tracking-widest font-black opacity-50">人工添加废物</span>
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <CartDrawer />
        <StoryModal isOpen={isStoryOpen} onClose={() => setIsStoryOpen(false)} />
      </main>
    </CartProvider>
  );
}
