import styles from './FounderStory.module.scss'

export default function FounderStory() {
  return (
    <section className={styles.founderSection}>
      <div className={styles.portraitPanel}></div>
      <div className={styles.storyPanel}>
        <div className={styles.storyContent}>
          <h2>Meet our founder.</h2>
          <p>
            Lucy&apos;s story is one you really need to read; it
            changed an industry forever.
          </p>
          <h3>READ MORE</h3>
        </div>
      </div>
    </section>
  )
}
