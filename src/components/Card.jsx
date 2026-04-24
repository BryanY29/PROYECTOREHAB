function Card({ children }) {
  return (
    <div className="
     bg-black/70 backdrop-blur-2xl 
      border border-red-500/20 
      rounded-2xl p-6 shadow-lg 
      hover:scale-105 hover:border-red-500/80 hover:shadow-red-500/40
      transition duration-300
    ">
      {children}
    </div>
  );
}

export default Card;