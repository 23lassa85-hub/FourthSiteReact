import styles from './ProductCards.module.scss'

export default function ProductCards() {
  return (
    <section className={styles.productSection}>
      <div className={styles.productWrap}>
        <div className={styles.productGrid}>
          <div className={styles.supplementCard}>
            <h2>Supplement.</h2>
            <p>Nine powerful ingredients.</p>
            <h3>One ultimate formula.</h3>
            <div className={styles.cardLinks}>
              <p>DISCOVER</p>
              <p>BUY</p>
            </div>
          </div>
          <div className={styles.laserCard}>
            <h2>Laser.</h2>
            <p>Ultimate skin regeneration.</p>
            <h3>A new dawn for beauty.</h3>
            <div className={styles.cardLinks}>
              <p>DISCOVER</p>
              <p>BUY</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
