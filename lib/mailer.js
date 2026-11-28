/* eslint-disable no-console */
import nodemailer from 'nodemailer'

// Email configs
const SMTP_HOST = process.env.SMTP_HOST
const SMTP_PORT = process.env.SMTP_PORT

const EMAIL_FROM = process.env.EMAIL_FROM
const EMAIL_FROM_PASS = process.env.EMAIL_FROM_PASS

const EMAIL_TO = process.env.EMAIL_TO

const EMAIL_SUBJECT = 'Новое письмо от пользователя сайта ЭлСи-Трейд!'
const getEmailTemplate = ({ email, message, name, tel, components, requestNumber }) => `
    <html>
        <body>
            <p><b>Номер заявки:</b> <i>${requestNumber}</i></p>
            ${name ? `<p><b>Запрос от </b> <i>${name}</i></p>` : ''}
            ${email ? `<p><b>Почта:</b> <i>${email}</i></p>` : ''}
            ${tel ? `<p><b>Телефон:</b> <i>${tel}</i></p>` : ''}
            ${
                message
                    ? `<p><b>Текст сообщения: </b></p>
                <p><i>${message}</i></p>`
                    : ''
            }
            ${
                components
                    ? `<p><b>Интересующие компоненты: </b></p>
                <p><i>${components}</i></p>`
                    : ''
            }
        </body>
    </html>
`

const _mailTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
})

export const sendMail = async (data) => {
    const { email, message, name, tel, components, files, requestNumber } = data || {}

    const attachments = Array.isArray(files)
        ? files.map((f) => ({
              filename: f.filename,
              content: f.content,
          }))
        : []

    try {
        const info = await _mailTransporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: process.env.EMAIL_TO,
            subject: `${EMAIL_SUBJECT} (Заявка №${requestNumber})`,
            html: getEmailTemplate({
                email,
                message,
                name,
                tel,
                components,
                requestNumber,
            }),
            attachments,
        })

        if (info.rejected.length > 0) {
            throw new Error(`Email rejected: ${info.rejected.join(', ')}`)
        }

        console.info('Email accepted by SMTP:', info.messageId)

        return true
    } catch (error) {
        console.error('Email sending failed:', error)
        throw error
    }
}
