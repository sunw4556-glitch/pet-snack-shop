import { Leaf, Heart, Recycle } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    description: "Sourced from local organic farms with no synthetic additives or preservatives."
  },
  {
    icon: Heart,
    title: "Healthy Digestion",
    description: "Focused on gut health and natural nutrients for a shiny coat and high energy."
  },
  {
    icon: Recycle,
    title: "Eco Packaging",
    description: "Compostable bags and carbon-neutral shipping because we love the Earth."
  }
];

export default function Features() {
  return (
    <section className="py-24 scroll-mt-24" id="features">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6 items-center">
        <div className="flex-1 bg-white rounded-3xl p-8 flex items-center space-x-6 border-4 border-dark/10 hover:border-primary transition-colors">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-3xl">🍖</div>
          <div>
            <h4 className="font-black text-lg">新鲜鲜肉</h4>
            <p className="text-sm text-muted">人类食用级别，不添加肉粉</p>
          </div>
        </div>
        <div className="flex-1 bg-white rounded-3xl p-8 flex items-center space-x-6 border-4 border-dark/10 hover:border-accent transition-colors">
          <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-3xl">🌿</div>
          <div>
            <h4 className="font-black text-lg">谷物0添加</h4>
            <p className="text-sm text-muted">科学配比，呵护肠胃健康</p>
          </div>
        </div>
        <div className="flex-1 bg-white rounded-3xl p-8 flex items-center space-x-6 border-4 border-dark/10 hover:border-secondary transition-colors">
          <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center text-3xl">❄️</div>
          <div>
            <h4 className="font-black text-lg">低温冷萃</h4>
            <p className="text-sm text-muted">锁住食材最原始鲜美营养</p>
          </div>
        </div>
      </div>
    </section>
  );
}
