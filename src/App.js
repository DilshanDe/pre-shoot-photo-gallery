import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import Download from 'yet-another-react-lightbox/plugins/download';
import 'yet-another-react-lightbox/styles.css';

// ඔයාගේ photos මෙතන direct දාන්න
const allPhotos = [
  // Wedding Photos
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
    title: 'Wedding Ceremony',
    category: 'Wedding'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
    title: 'Beautiful Bride',
    category: 'Wedding'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
    title: 'Wedding Day',
    category: 'Wedding'
  },
  
  // Pre-shoot Photos
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800',
    title: 'Pre-wedding Love',
    category: 'Pre-shoot'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800',
    title: 'Couple Goals',
    category: 'Pre-shoot'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1594552072238-3e0f87fa9bd8?w=800',
    title: 'Love Story',
    category: 'Pre-shoot'
  },
  
  // Homecoming Photos
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800',
    title: 'Homecoming',
    category: 'Homecoming'
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800',
    title: 'Family Time',
    category: 'Homecoming'
  },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ['All', 'Wedding', 'Pre-shoot', 'Homecoming'];

  const filteredPhotos =
    selectedCategory === 'All'
      ? allPhotos
      : allPhotos.filter((p) => p.category === selectedCategory);

  const downloadPhoto = (url, name) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.target = '_blank';
    link.click();
  };

  const downloadAll = () => {
    filteredPhotos.forEach((photo, i) => {
      setTimeout(() => {
        downloadPhoto(photo.url, `${photo.category}-${i + 1}.jpg`);
      }, i * 800);
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-40 py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-yellow-400">
            📸 Wedding Gallery
          </h1>
        </div>
      </header>

      {/* Hero */}
      <div className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${allPhotos[0]?.url})` }}
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6 text-yellow-400"
          >
            💑 Our Wedding
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl mb-8"
          >
            {allPhotos.length} Beautiful Moments
          </motion.p>
          <motion.a
            href="#gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="inline-block bg-yellow-400 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-500"
          >
            View Photos
          </motion.a>
        </div>
      </div>

      {/* Gallery */}
      <section id="gallery" className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-full font-semibold ${
                  selectedCategory === cat
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Download All */}
          <div className="text-center mb-8">
            <button
              onClick={downloadAll}
              className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700"
            >
              📥 Download All ({filteredPhotos.length})
            </button>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredPhotos.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="relative group overflow-hidden rounded-xl cursor-pointer"
                  onClick={() => {
                    setCurrentIndex(i);
                    setLightboxOpen(true);
                  }}
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                    <h3 className="text-xl font-bold text-yellow-400">
                      {photo.title}
                    </h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadPhoto(photo.url, `${photo.title}.jpg`);
                      }}
                      className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-500"
                    >
                      Download
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={currentIndex}
        slides={filteredPhotos.map((p) => ({ src: p.url }))}
        plugins={[Download]}
      />

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/94761191988"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 text-white p-5 rounded-full shadow-2xl z-50 hover:scale-110 transition"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
      {/* Footer */}
      <footer className="bg-gray-900 py-8 text-center">
        <p className="text-gray-400">© 2025 Our Wedding</p>
        <p className="text-yellow-400 mt-2">Thank you for celebrating!</p>
      </footer>
    </div>
  );
}

export default App;