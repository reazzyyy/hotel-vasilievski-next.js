import { ModalBackupSlider } from '@entities/modalBackup/ul/ModalBackupSlider/ModalBackupSlider';
import { MODAL_BACKUP_SM } from '@entities/modalBackup/model';
import styles from './ModalBackup.module.scss';

export function ModalBackup() {
  return (
    <>
      <div className={styles.overlay}></div>
      <div className="container">
        <div className={styles['modal-backup']}>
          <ModalBackupSlider cards={MODAL_BACKUP_SM} />
        </div>
      </div>
    </>
  );
}
