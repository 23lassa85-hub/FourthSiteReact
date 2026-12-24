import { siteImages } from '../imageCatalog'
import styles from './SiteFooter.module.scss'

export default function SiteFooter() {
  return (
    <section className={styles.footerPanel}>
      <div className={styles.shell}>
        <div className={styles.columns}>
          <div className={styles.linkGroup}>
            <h2>SUPPLEMENT</h2>
            <ul>
              <li>Benefits</li>
              <li>Formula</li>
              <li>Immunity</li>
              <li>Journal</li>
              <li>Reviews</li>
              <li><span>Buy</span></li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h2>LYMA LASER</h2>
            <ul>
              <li>LYMA Laser</li>
              <li>Active Mist</li>
              <li>Priming Serum</li>
              <li>Technology</li>
              <li>Results</li>
              <li>Journal</li>
              <li>Reviews</li>
              <li><span>Buy</span></li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h2>ABOUT</h2>
            <ul>
              <li>About</li>
              <li>Journal</li>
              <li>FAQs</li>
              <li>Contact</li>
              <li>Terms</li>
              <li>Privacy</li>
              <li>Warranty</li>
            </ul>
          </div>
          <div className={styles.linkGroup}>
            <h2>ACCOUNT</h2>
            <ul>
              <li>Activate</li>
              <li>My subscription</li>
              <li>Add extras</li>
              <li>My orders</li>
              <li>Account details</li>
              <li>Payment method</li>
              <li>Login details</li>
            </ul>
          </div>
          <div className={styles.signupColumn}>
            <h2>NEWSLETTER</h2>
            <p>Subscribe to our newsletter.</p>
            <div className={styles.signupControls}>
              <button className={styles.newsletterButton}>LYMA Newsletter</button>
              <button className={styles.submitButton}>SIGN UP</button>
            </div>
            <img src={siteImages.socialStrip} alt="Social networks" />
            <h3>© LYMA Life Ltd. 2021</h3>
          </div>
        </div>
      </div>
    </section>
  )
}
