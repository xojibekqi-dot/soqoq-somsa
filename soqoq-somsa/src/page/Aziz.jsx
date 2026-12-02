import { Link } from "react-router-dom";

function Aziz() {
  return (
    <nav className="flex gap-8 p-5 bg-orange-500 text-white">
      <Link to="/">Bosh sahifa</Link>
      <Link to="/menyu">Menyu</Link>
      <Link to="/about">Biz haqimizda</Link>
      <Link to="/contact">Aloqa</Link>
    </nav>
  );
}

export default Aziz;