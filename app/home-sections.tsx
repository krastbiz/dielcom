import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'
import styles from './site.module.css'

export function Hero() {
    return (
        <section className={styles['hero']} aria-labelledby="hero-title">
            <div className={styles['hero-circuits']} aria-hidden="true"></div>
            <div className={clsx(styles['wrap'], styles['hero-grid'])}>
                <div className={styles['hero-copy']}>
                    <div className={clsx(styles['eyebrow'], styles['light'])}>
                        <span></span> НАДЁЖНЫЕ СВЯЗИ. ТОЧНЫЕ РЕШЕНИЯ.
                    </div>
                    <h1 id="hero-title">
                        Электроника
                        <br />и оборудование
                        <br />
                        <span>для производства.</span>
                    </h1>
                    <p>
                        От микросхемы до промышленного контроллера.
                        <br className={styles['desktop-break']} /> Подбираем и поставляем компоненты, на которых
                        <br className={styles['desktop-break']} /> строятся ваши технологии.
                    </p>
                    <div className={styles['hero-actions']}>
                        <a className={styles['button']} href="#request">
                            Получить предложение
                        </a>
                        <a className={clsx(styles['button'], styles['button-outline'])} href="#catalog">
                            Смотреть продукцию
                        </a>
                    </div>
                    <div className={styles['hero-note']}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m12 3 8 3v6c0 5-8 9-8 9S4 17 4 12V6Z" />
                            <path d="m8 12 3 3 5-6" />
                        </svg>
                        Для юридических лиц и ИП · заказ от 10 000 ₽
                    </div>
                </div>
                <figure className={styles['hero-art']}>
                    <Image
                        src="/redesign/hero.svg"
                        alt="Микросхема и электронные дорожки в фирменных цветах ЭлСи-Трейд"
                        width={560}
                        height={560}
                        preload
                    />
                    <figcaption className={styles['art-label']}>
                        <span>КОМПЛЕКСНОЕ СНАБЖЕНИЕ</span>
                        От запроса до поставки
                    </figcaption>
                </figure>
            </div>
            <div className={clsx(styles['wrap'], styles['brand-strip'])}>
                <span>
                    Мировые
                    <br />
                    производители
                </span>
                <div>
                    <b>SIEMENS</b>
                    <b className={styles['schneider']}>
                        Schneider<small>Electric</small>
                    </b>
                    <b>ABB</b>
                    <b className={styles['smc']}>SMC</b>
                    <b className={styles['festo']}>FESTO</b>
                    <b>OMRON</b>
                </div>
            </div>
        </section>
    )
}

export function Company() {
    return (
        <section
            className={clsx(styles['section'], styles['company-section'])}
            id="company"
            aria-labelledby="company-title"
        >
            <div className={styles['wrap']}>
                <div className={styles['company-intro']}>
                    <div>
                        <div className={styles['eyebrow']}>О КОМПАНИИ</div>
                        <h2 id="company-title">
                            Понимаем, что стоит
                            <br />
                            за каждой позицией.
                        </h2>
                    </div>
                    <div className={styles['company-text']}>
                        <p>
                            ООО «ЭлСи-Трейд» специализируется на оптовых поставках микроэлектроники, промышленной
                            автоматики и оборудования.
                        </p>
                        <p>
                            Помогаем собрать необходимую номенклатуру у одного поставщика. Подбираем решение под объём,
                            задачи и бюджет вашего предприятия.
                        </p>
                    </div>
                </div>
                <div className={styles['principles']}>
                    <article>
                        <div className={styles['feature-icon']}>
                            <svg viewBox="0 0 48 48" aria-hidden="true">
                                <path d="m24 6 19 10-19 10L5 16Z" />
                                <path d="m5 25 19 10 19-10M5 34l19 10 19-10" />
                            </svg>
                        </div>
                        <h3>Широкий ассортимент</h3>
                        <i></i>
                        <p>
                            Компоненты, модули, автоматика и измерительная техника. Отдельные позиции и комплексное
                            снабжение.
                        </p>
                        <small>ЭЛЕКТРОНИКА · АВТОМАТИКА · ПРИБОРЫ</small>
                    </article>
                    <article>
                        <div className={clsx(styles['feature-icon'], styles['amber'])}>
                            <svg viewBox="0 0 48 48" aria-hidden="true">
                                <path d="M10 5v38M24 5v38M38 5v38" />
                                <circle cx="10" cy="29" r="5" />
                                <circle cx="24" cy="17" r="5" />
                                <circle cx="38" cy="25" r="5" />
                            </svg>
                        </div>
                        <h3>Гибкие условия</h3>
                        <i></i>
                        <p>
                            Индивидуальное предложение под ваш заказ. Согласовываем номенклатуру, стоимость и условия
                            поставки.
                        </p>
                        <small>ОПТ · ИНДИВИДУАЛЬНЫЙ ПОДХОД</small>
                    </article>
                    <article>
                        <div className={styles['feature-icon']}>
                            <svg viewBox="0 0 48 48" aria-hidden="true">
                                <path d="m24 4 17 6v13c0 11-17 21-17 21S7 34 7 23V10Z" />
                                <path className={styles['shield-check']} d="m16 24 6 6 11-13" />
                            </svg>
                        </div>
                        <h3>Надёжность</h3>
                        <i></i>
                        <p>
                            Контроль качества и сопровождение заказа на каждом этапе — от подбора позиций до передачи
                            товара.
                        </p>
                        <small>КАЧЕСТВО · ВНИМАНИЕ К ДЕТАЛЯМ</small>
                    </article>
                </div>
            </div>
        </section>
    )
}

export function Process() {
    return (
        <section className={clsx(styles['section'], styles['process-section'])} aria-labelledby="process-title">
            <div className={styles['wrap']}>
                <div className={styles['section-heading']}>
                    <div>
                        <div className={styles['eyebrow']}>КАК МЫ РАБОТАЕМ</div>
                        <h2 id="process-title">
                            Прозрачно.
                            <br />
                            На каждом этапе.
                        </h2>
                    </div>
                    <p>Присылайте перечень позиций или опишите задачу — мы поможем с подбором и условиями поставки.</p>
                </div>
                <ol className={styles['process']}>
                    <li>
                        <div className={styles['step-icon']}>
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                                <path d="M5 5h22v17H15l-7 5v-5H5Z" />
                                <path d="M10 11h12M10 16h8" />
                            </svg>
                        </div>
                        <h3>Ваш запрос</h3>
                        <p>Партномера, спецификация или описание задачи.</p>
                    </li>
                    <li>
                        <div className={styles['step-icon']}>
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                                <circle cx="13" cy="13" r="8" />
                                <path d="m19 19 9 9M10 13h6M13 10v6" />
                            </svg>
                        </div>
                        <h3>Подбор позиций</h3>
                        <p>Уточняем номенклатуру, требования и сроки.</p>
                    </li>
                    <li>
                        <div className={styles['step-icon']}>
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                                <path d="M8 3h12l6 6v20H8ZM20 3v7h6M13 16h8M13 22h8" />
                            </svg>
                        </div>
                        <h3>Предложение</h3>
                        <p>Согласовываем цены и условия под ваш заказ.</p>
                    </li>
                    <li>
                        <div className={styles['step-icon']}>
                            <svg viewBox="0 0 32 32" aria-hidden="true">
                                <path d="m16 3 12 7v14l-12 6-12-6V10Zm0 13v14M4 10l12 6 12-6M10 6l12 7" />
                            </svg>
                        </div>
                        <h3>Поставка</h3>
                        <p>Сопровождаем заказ и контролируем качество.</p>
                    </li>
                </ol>
            </div>
        </section>
    )
}

export function Faq() {
    return (
        <section className={clsx(styles['section'], styles['faq-section'])} aria-labelledby="faq-title">
            <div className={clsx(styles['wrap'], styles['faq-layout'])}>
                <div>
                    <div className={styles['eyebrow']}>ПОЛЕЗНО ЗНАТЬ</div>
                    <h2 id="faq-title">
                        Перед первым
                        <br />
                        запросом.
                    </h2>
                    <a className={styles['underlink']} href="tel:+78126035004">
                        Обсудить задачу по телефону
                    </a>
                </div>
                <div className={styles['faq-list']}>
                    <details>
                        <summary>С кем вы работаете?</summary>
                        <p>
                            С юридическими лицами и индивидуальными предпринимателями. Минимальная сумма заказа для
                            новых партнёров — 10 000 ₽.
                        </p>
                    </details>
                    <details>
                        <summary>Что указать в запросе?</summary>
                        <p>
                            Партномер, производителя, количество и желаемый срок поставки. Если важно — корпус, год
                            производства и дополнительные требования к компонентам.
                        </p>
                    </details>
                    <details>
                        <summary>Можно прислать готовую спецификацию?</summary>
                        <p>
                            Да. Прикрепите файл к письму на <a href="mailto:sales@elctrade.ru">sales@elctrade.ru</a> или
                            воспользуйтесь <Link href="/request">формой с загрузкой файла</Link> на действующем сайте.
                        </p>
                    </details>
                    <details>
                        <summary>Как узнать стоимость и срок поставки?</summary>
                        <p>
                            Отправьте перечень нужных позиций. Стоимость, доступность и срок поставки уточняются
                            индивидуально в коммерческом предложении.
                        </p>
                    </details>
                </div>
            </div>
        </section>
    )
}

export function Contacts() {
    return (
        <section className={styles['contacts-section']} id="contacts">
            <div className={clsx(styles['wrap'], styles['contacts-layout'])}>
                <div>
                    <div className={styles['eyebrow']}>КОНТАКТЫ</div>
                    <h2>
                        На связи с вашим
                        <br />
                        производством.
                    </h2>
                </div>
                <div className={styles['contact-details']}>
                    <div>
                        <span>Электронная почта</span>
                        <a href="mailto:sales@elctrade.ru">sales@elctrade.ru</a>
                    </div>
                    <div>
                        <span>Телефон</span>
                        <a href="tel:+78126035004">+7 (812) 603-50-04</a>
                    </div>
                    <div className={styles['address']}>
                        <span>Адрес</span>
                        <p>
                            196006, г. Санкт-Петербург, ул. Коли Томчака,
                            <br />
                            д. 28, литера Ц, помещение 1-Н, офис 413
                        </p>
                        <a
                            className={styles['map-link']}
                            href="https://yandex.ru/maps/?text=Санкт-Петербург%2C%20Коли%20Томчака%2C%2028"
                            target="_blank"
                            rel="noopener"
                        >
                            Открыть на Яндекс Картах
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
