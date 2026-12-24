import { siteImages } from '../imageCatalog'
import styles from './TopBar.module.scss'

export default function TopBar() {
  return (
    <header className={styles.topbar}>
      <nav>
        <div className={styles.primaryMenu}>
          <ul>
            <li>SUPPLEMENT</li>
            <li>LASER</li>
            <li>REVIEWS</li>
            <li>JOURNAL</li>
            <li>ABOUT</li>
          </ul>
        </div>
        <img src={siteImages.brandLogo} className={styles.brandMark} alt="LYMA" />
        <div className={styles.utilityMenu}>
          <ul>
            <li>HELP &amp; SUPPORT</li>
            <li>ACTIVATE</li>
            <li>ACCOUNT</li>
            <li>BUY</li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
