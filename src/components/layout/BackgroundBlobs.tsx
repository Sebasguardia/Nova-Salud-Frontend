import { motion } from 'motion/react'

const BackgroundBlobs = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    {/* Blob 1 — top left */}
    <motion.div
      className="absolute w-[500px] h-[500px] rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(217,119,6,0.12), transparent)',
        top: '-180px',
        left: '-180px',
      }}
      animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
    />
    {/* Blob 2 — bottom right */}
    <motion.div
      className="absolute w-[450px] h-[450px] rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(163,45,45,0.08), transparent)',
        bottom: '-120px',
        right: '-120px',
      }}
      animate={{ x: [0, -35, 0], y: [0, -25, 0] }}
      transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
    />
    {/* Blob 3 — center */}
    <motion.div
      className="absolute w-[350px] h-[350px] rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(59,109,17,0.06), transparent)',
        top: '40%',
        left: '45%',
      }}
      animate={{ x: [0, 25, -15, 0], y: [0, -20, 15, 0] }}
      transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>
)

export default BackgroundBlobs