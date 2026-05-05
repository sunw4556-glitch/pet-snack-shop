import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductProps {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

export default function ProductCard(props: ProductProps) {
  const { name, price, image, category } = props;
  const { addToCart } = useCart();

  return (
    <motion.div 
      whileHover={{ y: -12 }}
      className="group card-vibrant overflow-hidden flex flex-col p-6 h-full"
    >
      <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-6 bg-secondary/20 border-2 border-dark/5">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <button 
          onClick={(e) => { e.stopPropagation(); addToCart(props); }}
          className="absolute top-4 right-4 bg-white text-dark p-3 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0 active:scale-95"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
      
      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className="px-3 py-1 bg-secondary/50 rounded-full text-[10px] uppercase font-black text-dark">{category}</span>
          <span className="text-lg font-black text-primary">{price}</span>
        </div>
        <h3 className="text-xl font-black text-dark mb-4">{name}</h3>
        
        <button 
          onClick={() => addToCart(props)}
          className="mt-auto w-full py-3 btn-outline text-xs uppercase active:bg-dark active:text-white transition-all"
        >
          加入零食袋
        </button>
      </div>
    </motion.div>
  );
}
