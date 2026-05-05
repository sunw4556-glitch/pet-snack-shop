import { Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-24 pb-12" id="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-black mb-8 italic">小狗哇塞零食铺</h2>
            <p className="text-white/70 max-w-sm mb-8 leading-relaxed">
              “我们相信宠物值得和我们一样的生活品质。我们的使命是提供全宇宙最健康、最有趣的美味零食。”
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border-4 border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all"><Instagram size={20} /></a>
              <a href="#" className="w-12 h-12 rounded-full border-4 border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all"><Twitter size={20} /></a>
              <a href="#" className="w-12 h-12 rounded-full border-4 border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-black mb-6 text-primary">快速链接</h4>
            <ul className="flex flex-col gap-4 font-bold text-lg">
              <li><a href="#" className="hover:text-primary transition-colors">品牌故事</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">零食铺子</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">订阅服务</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">关于我们</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-black mb-6 text-primary">萌宠通讯</h4>
            <p className="text-sm mb-4 opacity-70">现在加入，首单可享 9 折优惠！</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="你的邮箱地址" 
                className="bg-white/5 border-4 border-white/10 rounded-2xl px-6 py-3 flex-1 focus:outline-none focus:border-primary"
              />
              <button className="btn-primary w-full py-3">
                立即加入
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t-4 border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm opacity-40 font-bold">
          <p>© 2024 PETSNACK 萌宠趣食. 保留所有权利。</p>
          <div className="flex gap-8">
            <a href="#">隐私权政策</a>
            <a href="#">服务条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
