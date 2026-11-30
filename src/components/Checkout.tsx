import { BasketItem } from '#/ui/BasketItem'
import { Guess } from '#/ui/Guess'
import { Numpad } from '#/ui/Numpad'
import { PriceOutput } from '#/ui/PriceOutput'
import { RaisedButton } from '#/ui/RaisedButton'
import { useState } from 'react'

function ProductDisplay() {
  return (
    <section className="flex min-h-0 min-w-0 flex-2 flex-col">
      <div className="flex shrink-0 justify-between pb-1 text-[clamp(12px,1.2vw,16px)] font-bold text-orange-700 dark:text-orange-300">
        <span>ARTIKEL 2</span>
        <span>2 / 5</span>
      </div>
      <div className="flex min-h-0 flex-1 gap-2 sm:gap-3 border-y border-stone-200 dark:border-stone-700">
        <div className="flex min-h-0 min-w-0 flex-1 items-center justify-center bg-white dark:bg-stone-200">
          <div className="aspect-square h-full max-w-full">
            <img
              className="h-full w-full object-contain"
              src="/milk.svg"
              alt="Packung Vollmilch"
            />
          </div>
        </div>
        <GuessHistory />
      </div>
      <div className="shrink-0 pt-2 text-[clamp(18px,2vw,24px)] font-bold leading-tight">
        Frische Vollmilch 3,5 % · 1 Liter
      </div>
    </section>
  )
}

function GuessHistory() {
  return (
    <div
      aria-label="Bisherige Versuche"
      className="grid min-h-0 w-max max-w-[55%] shrink-0 grid-rows-6 divide-y divide-stone-200 dark:divide-stone-700"
    >
      <Guess num={1} price="1,89 €" band="close" direction="lower" />
      <Guess num={2} price="0,99 €" band="far" direction="higher" />
      <Guess num={3} />
      <Guess num={4} />
      <Guess num={5} />
      <Guess num={6} />
    </div>
  )
}

function PriceEntry() {
  const [digits, setDigits] = useState('')
  const value = (Number(digits || '0') / 100).toFixed(2).replace('.', ',')

  return (
    <section className="grid min-h-0 flex-3 grid-rows-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1fr)] gap-1 sm:gap-2">
      <PriceOutput value={value} />
      <Numpad
        onDigit={(num) =>
          setDigits((current) =>
            (current + String(num)).replace(/^0+/, '').slice(0, 5),
          )
        }
        onClear={() => setDigits('')}
        onBack={() => setDigits((current) => current.slice(0, -1))}
      />
      <div className="min-h-0 text-[clamp(18px,2vw,26px)]">
        <RaisedButton color="highlight">PREIS PRÜFEN ↵</RaisedButton>
      </div>
    </section>
  )
}

function Basket() {
  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-md bg-white shadow-md dark:bg-stone-800">
      <div className="shrink-0 bg-orange-600 px-3 py-1 text-[clamp(14px,1.5vw,18px)] text-white">
        WARENKORB
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 divide-x divide-stone-200 dark:divide-stone-700">
        <BasketItem
          number={1}
          status="completed"
          name="Bio Bananen"
          score={80}
        />
        <BasketItem number={2} status="current" name="Frische Vollmilch" />
        <BasketItem number={3} status="pending" />
        <BasketItem number={4} status="pending" />
        <BasketItem number={5} status="pending" />
      </div>
    </aside>
  )
}

export function Checkout() {
  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden">
      <div className="flex h-full min-h-0 max-h-200 w-full max-w-135 flex-col gap-2">
        <div className="h-[15%] max-h-28 min-h-0 shrink-0">
          <Basket />
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-hidden rounded-md bg-white p-2 shadow-md dark:bg-stone-800 sm:p-3">
          <ProductDisplay />
          <PriceEntry />
        </div>
      </div>
    </main>
  )
}
