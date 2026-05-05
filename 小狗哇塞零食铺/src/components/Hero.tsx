import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenStory: () => void;
}

export default function Hero({ onOpenStory }: HeroProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden scroll-mt-24" id="hero">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="z-10 space-y-6"
        >
          <div className="inline-block px-4 py-1 bg-secondary rounded-full text-xs font-black uppercase">
            🐾 100% 纯天然食材
          </div>
          <h1 className="text-7xl md:text-8xl font-black leading-[1.1] text-dark">
            给毛孩子<br/>
            <span className="text-primary">加点心</span>意
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-md leading-relaxed">
            严选人类食用级别肉源，低温慢火烘焙。保留食材本味，让每一次奖赏都充满健康与爱。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#shop" className="btn-primary px-10 py-5 text-lg flex items-center justify-center gap-3">
              探索明星单品 <ArrowRight size={20} />
            </a>
            <button 
              onClick={onOpenStory}
              className="btn-outline px-10 py-5 text-lg flex items-center justify-center"
            >
              了解更多
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex items-center justify-center h-full"
        >
          {/* Abstract Decorative Background */}
          <div className="absolute w-[450px] h-[450px] bg-accent rounded-full -z-10 translate-x-10"></div>
          <div className="absolute w-40 h-40 bg-secondary rounded-full -z-10 -translate-y-40 -translate-x-32"></div>

          <div className="w-[320px] h-[480px] card-vibrant p-8 flex flex-col items-center justify-between relative transform rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-48 bg-primary rounded-3xl flex items-center justify-center overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1544136528-7685a3c2602a?auto=format&fit=crop&q=80&w=600" 
                alt="Salmon Treats"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-dark">脆脆三文鱼</h3>
              <p className="text-xs text-muted">高蛋白 · 低脂肪 · 易消化</p>
            </div>
            <div className="w-full space-y-2">
              <div className="h-2 bg-bg rounded-full">
                <div className="h-full bg-primary w-[85%] rounded-full"></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold">
                <span>新鲜度 99%</span>
                <span>回购率 95%</span>
              </div>
            </div>
            <button className="w-full py-3 bg-dark text-white rounded-xl font-bold uppercase text-xs">
              加入购物车
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Icons */}
      <div className="absolute top-32 right-12 text-4xl opacity-20 select-none animate-bounce">🦴</div>
      <div className="absolute bottom-48 left-8 text-4xl opacity-20 select-none animate-pulse">✨</div>
    </section>
  );
}
