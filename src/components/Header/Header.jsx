import "./Header.css";
import dataStructuresImg from "../../assets/data-structures.svg";

const dsDescription = ["Fundamental", "Essential", "Advanced"];

function getIndex() {
  const randomIndex = Math.floor(Math.random() * dsDescription.length);
  return randomIndex;
}
export default function Header() {
  const description = dsDescription[getIndex()];
  return (
    <header>
      <img src={dataStructuresImg} alt="Data structures visualization" />
      <h1>Data Structures</h1>
      <p>
        {description} data structures you will need for solving complex
        algorithmic problems and building efficient applications!
      </p>
    </header>
  );
}
