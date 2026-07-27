import { motion } from "framer-motion";

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-dashed border-ink-300 bg-white/60 px-6 py-14 sm:py-20 text-center"
    >
      {Icon && (
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary-2/10 border border-primary/15">
          <Icon size={26} className="text-primary" />
        </div>
      )}

      <h3 className="text-base font-semibold text-ink-800">{title}</h3>

      {description && (
        <p className="mx-auto mt-1.5 max-w-[24rem] text-sm text-ink-500">{description}</p>
      )}

      {action && <div className="mx-auto mt-6 max-w-[20rem]">{action}</div>}
    </motion.div>
  );
}

export default EmptyState;
