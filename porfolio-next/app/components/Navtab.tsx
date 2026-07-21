import Link from "next/link";
import style from "./navtab.module.css";

function Navtab() {
  return (
    <nav className={style.navtab}>
      <ul className={style["nav-list"]}>
        <li>
          <Link href="/">Inicio</Link>
        </li>

        <li>
          <Link href="/about">Sobre mí</Link>
        </li>

        <li>
          <Link href="/projects">Proyectos</Link>
        </li>

        <li>
          <Link href="/contact">Contacto</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navtab;