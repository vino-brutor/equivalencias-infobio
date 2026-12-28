import style from './Header.module.css'
import { NavLink } from 'react-router-dom';

function Header() {
    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? `${style.link} ${style.linkSelected}` : style.link;

    return (
        <nav className={style.header}>            
            <p>Equivalências InfoBio</p>
            
            <div className={style.links}>
                <NavLink to="/" end className={getLinkClass}>Consultar equivalências</NavLink>
                <NavLink to="/grade" className={getLinkClass}>Minha grade</NavLink>
            </div>
        </nav>
    );
}

export default Header
