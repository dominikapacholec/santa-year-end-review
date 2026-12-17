import styles from './app-header.module.css';

export function AppHeader() {
  return (
    <header className={styles['header']}>
      <div className={styles['brand']}>
        <span className={styles['kicker']}>Christmas Survival Edition</span>
        <h1 className={styles['title']}>Santa&rsquo;s Great Year-End Review</h1>
        <p className={styles['subtitle']}>Annual performance review meets Christmas chaos.</p>
      </div>
    </header>
  );
}
