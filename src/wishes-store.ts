/*
 * Where guest notes are saved.
 * Right now: in the guest's own browser. To share notes between all guests,
 * replace the three functions below with calls to a database. Nothing else
 * in the website needs to change.
 */

export interface Wish {
  id: string
  name: string
  text: string
  createdAt: number
}

const KEY = 'shaadi-wishes'

function read(): Wish[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(data) ? (data as Wish[]) : []
  } catch {
    return []
  }
}

function write(wishes: Wish[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(wishes))
  } catch {
    // Storage can be blocked (private mode). The note still shows until the page closes.
  }
}

export async function loadWishes(): Promise<Wish[]> {
  return read()
}

export async function addWish(name: string, text: string): Promise<Wish> {
  const wish: Wish = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name, text, createdAt: Date.now() }
  write([wish, ...read()])
  return wish
}

export async function removeWish(id: string): Promise<void> {
  write(read().filter((w) => w.id !== id))
}
