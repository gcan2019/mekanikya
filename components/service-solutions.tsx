import styles from './service-solutions.module.css';

export default function ServiceSolutions({ title, items, id = 'service-solutions' }: {
  title: string;
  items: readonly string[];
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section className={styles.section} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul className={styles.list}>
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
