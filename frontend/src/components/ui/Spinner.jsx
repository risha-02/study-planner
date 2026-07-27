import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="h-10 w-10 rounded-full border-2 border-ink-200 border-t-primary"
      />
      <p className="text-sm font-medium text-ink-500">Loading your plans...</p>
    </div>
  );
}

export default Loader;
