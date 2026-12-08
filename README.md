# [Preisle](https://preisle.timo.wtf)

A daily puzzle game where you guess prices of items in german stores. Inspired by [Costcodle](https://costcodle.org/).

Play it on: https://preisle.timo.wtf

## Gameplay

- Each day has a new puzzle with 5 products.
- The player guesses one product after another.
- The player has 6 guesses per product.
- While guessing, the player gets hints if they guessed too high or too low.
- If the guessed price is close (within 20% or 1€), it shows that the guess is close.
- The guess is accepted within 3% or 15c, and you cannot add anymore guesses, even if you still have guesses left. This is so that the player has to think for a bit before guessed (for example, products at "dm" usually end with 5 cents and not 9 cents like other stores as "REWE" do. For example if you guess 4.99€ for a product at dm, you can't correct it to 4.95€. It's accepted immediately, and you have to deal with the difference)
- The difference of all final guesses are combined, which is your final score.

## Getting started

This is an SPA using React, Tanstack Router and Vite.

You need Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

to build, run

```bash
pnpm build
```

to test, run... nothing because I didn't write tests yet lol.

## Daily puzzle data

The daily puzzle data is in a separate private repo. The puzzle data is publicly available so there's no need for it to be private, but less spoilers, I guess.
