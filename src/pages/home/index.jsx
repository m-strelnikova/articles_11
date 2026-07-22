import { useLocation, NavLink } from 'react-router';
import style from './styles.module.css';


function Home() {
    const location = useLocation();
    console.log(location);    
    return (
    <nav className={style.nav}>
        <NavLink to="/articleList" className={style.nav_to_art}>An article list</NavLink>
    </nav>
    );
}
export default Home;