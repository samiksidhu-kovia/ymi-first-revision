export default function GoldButton({ children, variant = "filled", className = "", ...props }) {
  const base = "inline-flex items-center justify-center px-7 py-3 text-sm font-sans font-semibold uppercase tracking-wider transition-all duration-300 rounded-sm";
  
  const styles = {
    filled: `${base} bg-ymi-gold text-ymi-dark hover:bg-ymi-gold/90 ${className}`,
    outline: `${base} border border-ymi-gold text-ymi-gold hover:bg-ymi-gold/10 ${className}`,
  };

  return (
    <button className={styles[variant]} {...props}>
      {children}
    </button>
  );
}