import styles from './InnovationBanner.module.scss'

export default function InnovationBanner() {
  return (
    <section className={styles.innovationSection}>
      <div className={styles.innovationInner}>
        <h2>
          Wellness innovation at its<br />
          scientific best.
        </h2>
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
