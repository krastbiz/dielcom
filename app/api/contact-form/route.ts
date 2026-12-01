import { readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import nodemailer from 'nodemailer'
import { requestLimits, uploadLimits } from '../../request-limits'

export const runtime = 'nodejs'

const maxBodyBytes = uploadLimits.bytes + 64 * 1024
let counterQueue = Promise.resolve()

function takeRequestNumber(): Promise<number> {
    const operation = counterQueue.then(async () => {
        const file = process.env.REQUEST_COUNTER_PATH || path.resolve('request-counter.txt')
        const previous = Number((await readFile(/* turbopackIgnore: true */ file, 'utf8')).trim())
        if (!Number.isSafeInteger(previous) || previous < 1 || previous >= Number.MAX_SAFE_INTEGER) {
            throw new Error('Invalid request counter')
        }
        const next = previous + 1
        const temporary = `${file}.${process.pid}.tmp`
        await writeFile(temporary, `${next}\n`, { mode: 0o600 })
        await rename(temporary, file)
        return next
    })
    counterQueue = operation.then(
        () => undefined,
        () => undefined,
    )
    return operation
}

function error(message: string, status: number) {
    return Response.json({ error: message }, { status })
}

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 25,
    secure: process.env.SMTP_PORT === '465',
    requireTLS: process.env.SMTP_REQUIRE_TLS === '1',
    auth:
        process.env.SMTP_USER && process.env.SMTP_PASSWORD
            ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
            : undefined,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
    disableFileAccess: true,
    disableUrlAccess: true,
})

export async function POST(request: Request) {
    const origin = request.headers.get('origin')
    const host = request.headers.get('host')
    if (
        request.headers.get('sec-fetch-site') === 'cross-site' ||
        (origin && origin !== `https://${host}` && origin !== `http://${host}`)
    ) {
        return error('Invalid request origin.', 403)
    }

    const contentType = request.headers.get('content-type')
    if (!request.body || !contentType?.toLowerCase().startsWith('multipart/form-data;')) {
        return error('Expected multipart form data.', 415)
    }
    if (Number(request.headers.get('content-length')) > maxBodyBytes) {
        return error('Request too large.', 413)
    }

    let form: FormData
    let bodySize = 0
    const body = request.body.pipeThrough(
        new TransformStream<Uint8Array, Uint8Array>({
            transform(chunk, controller) {
                bodySize += chunk.byteLength
                if (bodySize > maxBodyBytes) controller.error(new RangeError('Request too large'))
                else controller.enqueue(chunk)
            },
        }),
    )
    try {
        form = await new Response(body, { headers: { 'content-type': contentType } }).formData()
    } catch {
        return bodySize > maxBodyBytes ? error('Request too large.', 413) : error('Invalid form data.', 400)
    }

    const fields = Object.fromEntries(
        Object.keys(requestLimits).map((field) => {
            const value = form.get(field)
            return [field, typeof value === 'string' ? value.trim() : '']
        }),
    ) as Record<keyof typeof requestLimits, string>
    const { company, name, email, tel, components } = fields
    const files = form.getAll('file').filter((file): file is File => file instanceof File && file.size > 0)

    if (
        !company ||
        !name ||
        !tel ||
        !/^[^\s@]+@[^\s@]+$/.test(email) ||
        (!components && files.length === 0) ||
        Object.entries(requestLimits).some(([field, max]) => fields[field as keyof typeof fields].length > max)
    ) {
        return error('Check the request fields.', 400)
    }
    if (files.length > uploadLimits.files || files.reduce((total, file) => total + file.size, 0) > uploadLimits.bytes) {
        return error('Attachments too large.', 413)
    }

    try {
        const requestNumber = await takeRequestNumber()
        const attachments = await Promise.all(
            files.map(async (file) => ({
                filename: file.name.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 180) || 'specification',
                content: Buffer.from(await file.arrayBuffer()),
            })),
        )
        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: `Новая заявка №${requestNumber}`,
            text: [
                `Номер заявки: ${requestNumber}`,
                `Компания / ИП: ${company}`,
                `Контактное лицо: ${name}`,
                `Электронная почта: ${email}`,
                `Телефон: ${tel}`,
                '',
                components ? `Необходимые позиции:\n${components}` : 'Спецификация во вложении.',
            ].join('\n'),
            attachments,
        })
        return Response.json({ success: true, requestNumber })
    } catch (issue) {
        console.error('Request submission failed:', issue instanceof Error ? issue.name : 'UnknownError')
        return error('Could not send request.', 500)
    }
}
