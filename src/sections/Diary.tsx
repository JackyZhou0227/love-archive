import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { diaryPhotos } from '../data/diary';
import { Grid, LayoutGrid, MapPin, Calendar, Tag, X, Heart } from 'lucide-react';

export default function Diary() {
  const [layout, setLayout] = useState<'grid' | 'masonry'>('masonry');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<typeof diaryPhotos[0] | null>(null);

  // 提取所有标签
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    diaryPhotos.forEach(photo => photo.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, []);

  // 过滤照片
  const filteredPhotos = useMemo(() => {
    if (!selectedTag) return diaryPhotos;
    return diaryPhotos.filter(photo => photo.tags.includes(selectedTag));
  }, [selectedTag]);

  return (
    <section id="diary" className="py-20 px-4 bg-gradient-to-b from-white to-pink-50/50">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4 font-['Dancing_Script']">
            我们的手账
          </h2>
          <p className="text-pink-500/70 text-lg">
            捕捉的瞬间，永恒的爱
          </p>
        </motion.div>

        {/* 工具栏 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
        >
          {/* 标签筛选 */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedTag === null
                  ? 'bg-pink-500 text-white shadow-lg shadow-pink-200'
                  : 'bg-pink-100 text-pink-600 hover:bg-pink-200'
              }`}
            >
              全部
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${
                  selectedTag === tag
                    ? 'bg-pink-500 text-white shadow-lg shadow-pink-200'
                    : 'bg-pink-100 text-pink-600 hover:bg-pink-200'
                }`}
              >
                <Tag className="w-3 h-3" />
                {tag}
              </button>
            ))}
          </div>

          {/* 布局切换 */}
          <div className="flex items-center gap-2 bg-pink-100 rounded-lg p-1">
            <button
              onClick={() => setLayout('grid')}
              className={`p-2 rounded-md transition-all ${
                layout === 'grid'
                  ? 'bg-white text-pink-600 shadow-sm'
                  : 'text-pink-400 hover:text-pink-600'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setLayout('masonry')}
              className={`p-2 rounded-md transition-all ${
                layout === 'masonry'
                  ? 'bg-white text-pink-600 shadow-sm'
                  : 'text-pink-400 hover:text-pink-600'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* 照片墙 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={layout + selectedTag}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={
              layout === 'grid'
                ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
                : 'columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4'
            }
          >
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => setSelectedPhoto(photo)}
                className={`group relative overflow-hidden rounded-xl cursor-pointer shadow-md hover:shadow-xl transition-shadow ${
                  layout === 'masonry' ? 'break-inside-avoid mb-4' : ''
                }`}
              >
                {/* 拍立得边框 */}
                <div className="bg-white p-2 pb-16">
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-auto object-cover"
                    />
                    {/* 悬停遮罩 */}
                    <div className="absolute inset-0 bg-gradient-to-t from-pink-500/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* 底部信息 */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                      <Calendar className="w-3 h-3" />
                      {photo.date}
                      {photo.location && (
                        <>
                          <MapPin className="w-3 h-3 ml-2" />
                          {photo.location}
                        </>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-2 font-medium">
                      {photo.caption}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {photo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 bg-pink-100 text-pink-600 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 装饰角 */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* 空状态 */}
        {filteredPhotos.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-400">没有找到相关照片</p>
          </motion.div>
        )}
      </div>

      {/* 图片详情弹窗 */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full max-h-[60vh] object-contain bg-black"
                />
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {selectedPhoto.date}
                  </span>
                  {selectedPhoto.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {selectedPhoto.location}
                    </span>
                  )}
                </div>
                <p className="text-lg text-gray-800 mb-4">{selectedPhoto.caption}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedPhoto.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
