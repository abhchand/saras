import { Link } from 'react-router';
import logo from '../../assets/saras-logo.svg';
import styles from './Logo.module.css';

/** The Saras logo, which links to the home page. */
export function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <img src={logo} alt="Saras home" />
    </Link>
  );
}
