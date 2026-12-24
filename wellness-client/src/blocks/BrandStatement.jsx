import { siteImages } from '../imageCatalog'
import styles from './BrandStatement.module.scss'

export default function BrandStatement() {
  return (
    <section className={styles.manifestoSection}>
      <div className={styles.manifestoInner}>
        <h2>THE QUEST FOR BETTER.</h2>
        <img src={siteImages.productShot} alt="LYMA products" />
        <p>
          At LYMA, we&apos;re always searching for the perfect balance of science,<br />
          nature and technology. Every LYMA product has been designed to<br />
          work together. We know that when we discover the best, you&apos;ll<br />
          discover yours.
        </p>
      </div>
    </section>
  )
}
