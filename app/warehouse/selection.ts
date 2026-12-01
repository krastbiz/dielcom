'use client'

import { useMemo, useSyncExternalStore } from 'react'

type Item = { brand: string; partnumber: string; price?: string | number; quantity: number; selected: boolean }
type Selection = Record<string, Item>

const storageKey = 'selectedItems'
const eventName = 'warehouse-selection'
let inMemory: string | null = null
let useMemory = false

function subscribe(listener: () => void) {
    window.addEventListener('storage', listener)
    window.addEventListener(eventName, listener)
    return () => {
        window.removeEventListener('storage', listener)
        window.removeEventListener(eventName, listener)
    }
}

function snapshot() {
    if (useMemory) return inMemory
    try {
        return window.localStorage.getItem(storageKey)
    } catch {
        return inMemory
    }
}

function parse(raw: string | null): Selection {
    if (!raw) return {}
    try {
        const input: unknown = JSON.parse(raw)
        if (!input || typeof input !== 'object') return {}
        return Object.fromEntries(
            Object.entries(input).filter(
                ([, item]) =>
                    item &&
                    typeof item.brand === 'string' &&
                    typeof item.partnumber === 'string' &&
                    Number.isSafeInteger(item.quantity) &&
                    typeof item.selected === 'boolean' &&
                    (typeof item.price === 'string' || typeof item.price === 'number' || item.price === undefined),
            ),
        )
    } catch {
        return {}
    }
}

export function useSelection() {
    const raw = useSyncExternalStore(subscribe, snapshot, () => null)
    return useMemo(() => parse(raw), [raw])
}

export function saveItem(key: string, item: Item) {
    const next = JSON.stringify({ ...parse(snapshot()), [key]: item })
    inMemory = next
    try {
        window.localStorage.setItem(storageKey, next)
    } catch {
        useMemory = true
    }
    window.dispatchEvent(new Event(eventName))
}

const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' })

export function selectionDraft(selection: Selection) {
    const chosen = Object.values(selection).filter((item) => item.selected && item.quantity > 0)
    return chosen
        .map(({ partnumber, brand, quantity, price }) => {
            const amount = Number(price)
            const cost =
                Number.isFinite(amount) && amount > 0 ? ` · ${rubles.format(amount * quantity)}` : ' · цена по запросу'
            return `${partnumber} · ${brand} · ${quantity} шт.${cost}`
        })
        .join('\n')
}
