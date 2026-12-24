import styles from './HeroBanner.module.scss'

export default function HeroBanner() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1>THE FUTURE OF WELLNESS.</h1>
        <p>
          The perfect balance of science, nature and technology.<br />
          Prepare to look and feel your absolute best.
        </p>
        <div className={styles.actionRow}>
          <div className={styles.supplementAction}>
            <p>SUPPLEMENT</p>
          </div>
          <div className={styles.laserAction}>
            <p>LASER</p>
          </div>
        </div>
      </div>
    </section>
  )
}
