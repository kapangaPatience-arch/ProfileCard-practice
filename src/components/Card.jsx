function Card({ children }) {
  return (
    <div
      style={{
        border: "1px solid #fc15da",
        borderRadius: "8px",
        padding: "16px",
        textAlign: "center",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        width: "250px",
      }}
    >
      {children}
    </div>
  );
}

export default Card;
