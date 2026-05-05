import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShieldCheck, Sun } from 'lucide-react';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StoryModal({ isOpen, onClose }: StoryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark/60 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-6 md:inset-20 bg-bg rounded-[3rem] z-[101] shadow-2xl overflow-hidden border-8 border-primary/10 flex flex-col md:flex-row"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-12 h-12 bg-white border-4 border-dark rounded-full flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-all z-10 shadow-lg"
            >
              <X size={24} />
            </button>

            <div className="md:w-1/2 h-64 md:h-auto relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=1200" 
                alt="Founder and dog" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-sm font-black uppercase tracking-widest opacity-80 mb-2">Since 2024</p>
                <h3 className="text-4xl font-black italic">源于一次偶然的“哇塞”</h3>
              </div>
            </div>

            <div className="md:w-1/2 p-8 md:p-16 overflow-y-auto bg-white flex-1">
              <span className="text-primary font-black tracking-widest uppercase text-sm mb-6 block">品牌故事</span>
              <h2 className="text-4xl md:text-5xl text-dark mb-10 leading-tight">
                因为深爱，<br />
                <span className="text-primary italic">所以挑剔。</span>
              </h2>
              
              <div className="space-y-8 text-muted font-medium leading-relaxed">
                <p>
                  “小狗哇塞零食铺”的诞生并没有什么宏大的叙事。它仅仅始于一位资深铲屎官对市面上充斥着添加剂、肉粉零食的无奈。
                </p>
                <p>
                  我们认为，宠物不只是动物，它们是那个深夜里唯一守候你的人，是赋予家庭温度的灵魂。它们值得拥有的，远不止填饱肚子的食物，而是能让它们真正感到兴奋、感到“哇塞”的美味。
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                  <div className="p-6 bg-bg rounded-3xl border-4 border-dark/5">
                    <Heart className="text-primary mb-4" size={32} />
                    <h4 className="font-black text-dark mb-2">纯粹初心</h4>
                    <p className="text-xs opacity-70">拒绝一切肉粉与诱食剂，只保留食材本真的鲜甜。</p>
                  </div>
                  <div className="p-6 bg-bg rounded-3xl border-4 border-dark/5">
                    <ShieldCheck className="text-accent mb-4" size={32} />
                    <h4 className="font-black text-dark mb-2">严苛质检</h4>
                    <p className="text-xs opacity-70">人类级食品标准实验室，通过128项安全检测。</p>
                  </div>
                  <div className="p-6 bg-bg rounded-3xl border-4 border-dark/5">
                    <Sun className="text-secondary mb-4" size={32} />
                    <h4 className="font-black text-dark mb-2">能量奖赏</h4>
                    <p className="text-xs opacity-70">每一份零食都经过低温慢烘，锁住最原始的活力。</p>
                  </div>
                </div>

                <div className="pt-8 border-t-4 border-dark/5">
                  <p className="italic mb-6">
                    “我们不只是在做生意，我们是在传递爱。当你的狗狗吃下第一口，眼神里亮起光芒的那一刻，就是我们最想看到的‘哇塞’时刻。”
                  </p>
                  <button 
                    onClick={onClose}
                    className="btn-primary px-12 py-4"
                  >
                    开始哇塞之旅
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
