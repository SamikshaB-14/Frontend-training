// Importing the module styles (scoped to this component only)
import styles from './Box.module.css';

function CssModule() {
  return (
    <div className={styles.moduleBox}>
      <h3>Styled using CSS Modules</h3>
    </div>
  );
}

export default CssModule;
