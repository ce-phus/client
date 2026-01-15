import { motion } from 'framer-motion';
// Import your wheel3 if you still want to use it elsewhere
import { wheel4 } from '../assets';

const SplashScreen = () => {
  const potteryImage = wheel4

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 overflow-hidden"
    >
      {/* Subtle background atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 via-gray-50 to-teal-50/20 pointer-events-none" />

      {/* Main spinning wheel with REAL PHOTO */}
      <div className="relative scale-90 sm:scale-100">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="relative w-[420px] h-[420px] rounded-full overflow-hidden shadow-2xl"
          style={{
            boxShadow: `
              inset 0 40px 80px rgba(255,255,255,0.4),
              inset 0 -30px 60px rgba(0,0,0,0.3),
              0 40px 100px rgba(0,0,0,0.45)
            `,
          }}
        >
          {/* Real pottery photo as the base */}
          <img
            src={potteryImage}
            alt="Real potter hands throwing clay bowl"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: "center" }}
          />

          {/* Optional subtle artistic overlays to tie it into the dreamy style */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-black/5" />

          {/* Keep some wet sheen movement */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background: "radial-gradient(circle at 40% 40%, rgba(255,255,255,0.5) 0%, transparent 60%)",
            }}
          />

          {/* Your clay splatter particles for extra life */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 rounded-full blur-md bg-amber-800/60"
              style={{ left: "50%", top: "50%" }}
              animate={{
                x: [(Math.random() - 0.5) * 600, (Math.random() - 0.5) * 800],
                y: [(Math.random() - 0.8) * 400, 700],
                scale: [0, 1.2, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                delay: i * 0.25,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>

        {/* Splash basin */}
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[440px] h-28 bg-gradient-to-b from-blue-200/50 to-blue-400/30 rounded-full blur-2xl" />
      </div>

      {/* Branding & progress (same as before) */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1.3 }}
        className="absolute bottom-48 text-center"
      >
        <h1 className="text-7xl md:text-8xl font-extrabold text-stone-900 tracking-tight">IMANI</h1>
        <p className="text-3xl md:text-4xl text-stone-700 mt-2 tracking-wider">CERAMIC STUDIO</p>
      </motion.div>

      {/* Progress stages */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-xl px-6">
        <div className="h-2.5 bg-stone-300/60 rounded-full overflow-hidden shadow-inner">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-600 via-stone-700 to-amber-800"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default SplashScreen;