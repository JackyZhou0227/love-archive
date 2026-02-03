import { motion } from 'framer-motion';
import { coupleData } from '../data/couple';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 px-4 bg-gradient-to-b from-pink-50/50 to-pink-100/50">
      <div className="max-w-4xl mx-auto text-center">
        {/* 信封装饰 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* 信封顶部 */}
          <div className="relative bg-white rounded-t-2xl p-8 shadow-lg shadow-pink-100 max-w-md mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute -top-6 left-1/2 -translate-x-1/2"
            >
              <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white fill-white" />
              </div>
            </motion.div>
            
            <div className="pt-4">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-xl text-gray-700 font-medium mb-4"
              >
                永远爱你，
                <span className="text-pink-600 font-bold">
                  {coupleData.names.her}
                </span>
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent my-6"
              />
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
                className="text-pink-500 font-['Dancing_Script'] text-2xl"
              >
                {coupleData.names.him}
              </motion.p>
            </div>
          </div>
          
          {/* 信封底部三角形 */}
          <div className="flex justify-center">
            <div 
              className="w-0 h-0"
              style={{
                borderLeft: 'calc(100vw / 3) solid transparent',
                borderRight: 'calc(100vw / 3) solid transparent',
                borderTop: '60px solid white',
                maxWidth: '500px',
              }}
            />
          </div>
        </motion.div>

        {/* 版权信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <p className="text-pink-400 text-sm flex items-center justify-center gap-2">
            用爱制作
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 fill-pink-400" />
            </motion.span>
          </p>
          <p className="text-pink-300 text-xs mt-2">
            恋爱时光机 · {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
