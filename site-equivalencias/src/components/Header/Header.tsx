import style from './Header.module.css'
import { NavLink } from 'react-router-dom';

function Header() {
    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? `${style.link} ${style.linkSelected}` : style.link;

    return (
        <header className={style.header}>            
            <p>Equivalências InfoBio</p>
            
            <nav aria-label="Navegação principal" className={style.links}>
                <NavLink to="/" end className={getLinkClass}>Consultar equivalências</NavLink>
                <NavLink to="/grade" className={getLinkClass}>Minha grade</NavLink>
            </nav>
        </header>
    );
}

export default Header
