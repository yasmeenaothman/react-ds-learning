
export default function TabButton({ children, onClick, isActive }) {
  return (
    <li>
      <button
        className={isActive ? "active" : undefined}
        onClick={() => onClick(children)}
      >
        {children}
      </button>
    </li>
  );
}
