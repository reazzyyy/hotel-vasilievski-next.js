import { Accordion } from '@shared/ui/accordion';
import styles from './FaqSection.module.scss';
import { Button } from '@shared/ui';
import { getAccordionItems } from '@shared/api/bitrix/faq';

export async function FaqSection() {
  const FAQ_DATA = await getAccordionItems();

  return (
    <section className="faq-section">
      <div className="container">
        <div>
          <h2 className={styles.title}>Ответы на вопросы</h2>
          <div className={styles['faq-section__accordions']}>
            {FAQ_DATA.map((item, index) => (
              <Accordion key={index} {...item}>
                <span key={index}>{item.answer}</span>
              </Accordion>
            ))}
          </div>
          <Button variant="primary" link="#" className={styles['faq-section__button']}>
            Смотреть все ответы на вопросы
          </Button>
        </div>
      </div>
    </section>
  );
}
