import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-dark/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-bg border-l-8 border-primary/20 z-[70] shadow-2xl p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-dark flex items-center gap-3">
                我的零食袋 <span className="text-primary">({cart.length})</span>
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-12 h-12 bg-white border-4 border-dark rounded-2xl flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 pr-2">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-30 text-center">
                  <ShoppingBag size={80} className="mb-4" />
                  <p className="text-xl font-black italic">零食袋空空如也...</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 p-4 bg-white rounded-3xl border-4 border-dark/5">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-secondary/20">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-black text-dark">{item.name}</h4>
                        <p className="text-primary font-black text-sm">{item.price}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 bg-bg rounded-xl px-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-dark hover:text-primary"><Minus size={16} /></button>
                          <span className="font-black text-sm w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-dark hover:text-primary"><Plus size={16} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-muted hover:text-red-500 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-8 pt-8 border-t-4 border-dark/5 space-y-6">
                <div className="flex justify-between items-end">
                  <span className="text-muted font-bold">总计金额</span>
                  <span className="text-4xl font-black text-primary">¥{totalPrice.toFixed(2)}</span>
                </div>
                <button className="w-full py-5 btn-primary text-xl shadow-xl">
                  立即下单去哇塞
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
