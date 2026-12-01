'use client'

import clsx from 'clsx'
import ky, { isHTTPError } from 'ky'
import Link from 'next/link'
import { type FormEvent, useState } from 'react'
import { requestLimits, uploadLimits } from './request-limits'
import { selectionDraft, useSelection } from './warehouse/selection'
import styles from './site.module.css'

type Result = { requestNumber: number }

export function RequestForm({ draft }: { draft: string }) {
    const selection = useSelection()
    const [components, setComponents] = useState<string>()
    const [files, setFiles] = useState<File[]>([])
    const [error, setError] = useState('')
    const [pending, setPending] = useState(false)
    const [requestNumber, setRequestNumber] = useState<number>()
    const defaultComponents = [draft, selectionDraft(selection)].filter(Boolean).join('\n\n')
    const description = components ?? defaultComponents.slice(0, requestLimits.components)

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (pending) return
        const form = event.currentTarget
        const body = new FormData(form)
        for (const file of files) body.append('file', file, file.name)
        if (!description.trim() && files.length === 0) {
            setError('Опишите, что нужно поставить, или прикрепите спецификацию.')
            return
        }

        setPending(true)
        setError('')
        try {
            const result = await ky.post('/api/contact-form', { body, retry: 0, timeout: 35000 }).json<Result>()
            setRequestNumber(result.requestNumber)
            setFiles([])
            setComponents(undefined)
            form.reset()
        } catch (issue) {
            const status = isHTTPError(issue) ? issue.response.status : 0
            if (status === 413) setError('Уменьшите суммарный размер вложений до 10 МБ.')
            else if (status === 429) setError('Слишком много попыток. Попробуйте через несколько минут.')
            else setError('Заявку не удалось отправить. Попробуйте ещё раз или напишите на sales@elctrade.ru.')
        } finally {
            setPending(false)
        }
    }

    return (
        <div className={clsx(styles['request-form'], 'ym-hide-content')}>
            {requestNumber !== undefined ? (
                <div className={styles['form-success']} role="status">
                    <h3>Заявка принята</h3>
                    <p>Номер вашей заявки — {requestNumber}.</p>
                    <button type="button" className={styles.button} onClick={() => setRequestNumber(undefined)}>
                        Новая заявка
                    </button>
                </div>
            ) : (
                <form
                    onSubmit={submit}
                    method="post"
                    action="/api/contact-form"
                    encType="multipart/form-data"
                    className="ym-disable-submit"
                >
                    <h3>Запросить предложение</h3>
                    <p className={styles['form-intro']}>Укажите контакты и позиции или прикрепите спецификацию.</p>
                    <fieldset disabled={pending} className={styles['form-fields']}>
                        <div className={styles['form-row']}>
                            <label>
                                Компания / ИП
                                <input
                                    name="company"
                                    autoComplete="organization"
                                    required
                                    maxLength={requestLimits.company}
                                    placeholder="Название компании"
                                />
                            </label>
                            <label>
                                Ваше имя
                                <input
                                    name="name"
                                    autoComplete="name"
                                    required
                                    maxLength={requestLimits.name}
                                    placeholder="Как к вам обращаться"
                                />
                            </label>
                        </div>
                        <div className={styles['form-row']}>
                            <label>
                                Электронная почта
                                <input
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    required
                                    maxLength={requestLimits.email}
                                    placeholder="mail@company.ru"
                                />
                            </label>
                            <label>
                                Телефон
                                <input
                                    type="tel"
                                    name="tel"
                                    autoComplete="tel"
                                    required
                                    maxLength={requestLimits.tel}
                                    placeholder="+7 (___) ___-__-__"
                                />
                            </label>
                        </div>
                        <label>
                            Что необходимо поставить?
                            <textarea
                                name="components"
                                rows={4}
                                maxLength={requestLimits.components}
                                value={description}
                                onChange={(event) => setComponents(event.target.value)}
                                placeholder="Партномер, производитель, количество и желаемый срок поставки"
                            />
                        </label>
                        <label className={styles['file-picker']}>
                            Отправить спецификацию через форму с файлом
                            <input
                                type="file"
                                multiple
                                aria-describedby="file-limit"
                                onChange={(event) => {
                                    const next = [...files, ...Array.from(event.currentTarget.files ?? [])]
                                    event.currentTarget.value = ''
                                    if (
                                        next.length > uploadLimits.files ||
                                        next.reduce((size, file) => size + file.size, 0) > uploadLimits.bytes
                                    ) {
                                        setError('Можно прикрепить до 5 файлов общим размером до 10 МБ.')
                                        return
                                    }
                                    setFiles(next)
                                    setError('')
                                }}
                            />
                        </label>
                        <p className={styles['file-help']} id="file-limit">
                            До 5 файлов, суммарно до 10 МБ
                        </p>
                        {files.length > 0 && (
                            <ul className={styles['file-list']}>
                                {files.map((file, index) => (
                                    <li key={`${file.name}-${file.lastModified}-${index}`}>
                                        <span>{file.name}</span>
                                        <button
                                            type="button"
                                            aria-label={`Удалить файл ${file.name}`}
                                            onClick={() =>
                                                setFiles((current) =>
                                                    current.filter((_, position) => position !== index),
                                                )
                                            }
                                        >
                                            ×
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {error && (
                            <p className={styles['form-error']} role="alert">
                                {error}
                            </p>
                        )}
                        <button type="submit" className={clsx(styles.button, styles['form-submit'])}>
                            {pending ? 'Отправляем…' : 'Отправить запрос'}
                        </button>
                        <p className={styles['form-note']}>
                            Нажимая «Отправить запрос», вы даёте согласие на{' '}
                            <Link href="/policy#personalData">обработку персональных данных</Link>.
                        </p>
                    </fieldset>
                    <noscript>
                        <p className={styles['form-note']}>
                            Чтобы отправить запрос, напишите на <a href="mailto:sales@elctrade.ru">sales@elctrade.ru</a>
                            .
                        </p>
                    </noscript>
                </form>
            )}
        </div>
    )
}
