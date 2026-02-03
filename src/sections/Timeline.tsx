import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { timelineEvents } from '../data/timeline';
import { Heart, Film, Plane, Cake, MapPin, X } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  heart: Heart,
  film: Film,
  plane: Plane,
  cake: Cake,
};

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="timeline" className="py-20 px-4 bg-gradient-to-b from-white to-pink-50/50">
      <div className="max-w-5xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4 font-['Dancing_Script']">
            我们的旅程
          </h2>
          <p className="text-pink-500/70 text-lg">
            一起走过的每一步
          </p>
        </motion.div>

        {/* 时间轴 */}
        <div ref={containerRef} className="relative">
          {/* 中心线 */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "100%" } : { height: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 w-1 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-300 md:-translate-x-1/2 rounded-full"
          />

          {/* 事件卡片 */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = iconMap[event.icon] || Heart;
              const isLeft = index % 2 === 0;
              
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-start ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* 时间点 */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 z-10">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center shadow-lg shadow-pink-200"
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>

                  {/* 内容卡片 */}
                  <div className={`ml-16 md:ml-0 md:w-5/12 ${
                    isLeft ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                    <motion.div
                      whileHover={{ y: -5, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg shadow-pink-100 border border-pink-100"
                    >
                      {/* 日期标签 */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-pink-100 text-pink-600 text-sm rounded-full font-medium">
                          {event.date}
                        </span>
                        {event.location && (
                          <span className="flex items-center gap-1 text-pink-400 text-sm">
                            <MapPin className="w-3 h-3" />
                            {event.location}
                          </span>
                        )}
                      </div>

                      {/* 标题 */}
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {event.title}
                      </h3>

                      {/* 描述 */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {event.description}
                      </p>

                      {/* 图片 */}
                      {event.photos.length > 0 && (
                        <div className="grid grid-cols-2 gap-2">
                          {event.photos.map((photo, photoIndex) => (
                            <motion.div
                              key={photoIndex}
                              whileHover={{ scale: 1.05 }}
                              className="relative aspect-video rounded-lg overflow-hidden cursor-pointer"
                              onClick={() => setSelectedImage(photo)}
                            >
                              <img
                                src={photo}
                                alt={`${event.title} - ${photoIndex + 1}`}
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 图片 Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="放大查看"
            className="max-w-full max-h-full rounded-lg"
          />
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
        </motion.div>
      )}
    </section>
  );
}
