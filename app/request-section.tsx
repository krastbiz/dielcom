import clsx from 'clsx'
import { RequestForm } from './request-form'
import styles from './site.module.css'

export function RequestSection({ draft = '' }: { draft?: string }) {
    return (
        <section className={styles['request-section']} id="request" aria-labelledby="request-title">
            <div className={clsx(styles.wrap, styles['request-layout'])}>
                <div className={styles['request-copy']}>
                    <div className={clsx(styles['eyebrow'], styles['light'])}>НАЧНЁМ СОТРУДНИЧЕСТВО</div>
                    <h2 id="request-title">
                        Ваш следующий
                        <br />
                        проект начинается
                        <br />
                        <span>с одного запроса.</span>
                    </h2>
                    <p>
                        Расскажите, что нужно вашему производству. Подготовим коммерческое предложение под вашу задачу.
                    </p>
                    <div className={styles['request-direct']}>
                        <span>Можно связаться напрямую</span>
                        <a href="mailto:sales@elctrade.ru">sales@elctrade.ru</a>
                        <a href="tel:+78126035004">+7 (812) 603-50-04</a>
                    </div>
                    <div className={styles['request-rule']}>
                        <span></span>
                        <p>
                            Для юридических лиц и ИП
                            <br />
                            Минимальный заказ для новых партнёров — 10 000 ₽
                        </p>
                    </div>
                </div>
                <RequestForm draft={draft} />
            </div>
        </section>
    )
}
