# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Small groups playing the card game 101 together at one table. One player keeps the score on a mobile device during the game.

## Product Purpose

101 Scorekeeper replaces handwritten scorekeeper for a single in-person game. It makes recording each deal, checking every player's running total, and determining the result quick and reliable on one device.

## Positioning

A private, browser-local scorekeeper tailored to this 101 ruleset: a score that reaches exactly 101 or −101 resets to zero; a score below −101 or above 101 loses the game and ends the current game for all players.

## Operating Context

Players use one mobile device at the card table. A game has two to five named players. After each deal, the scorekeeper records positive or negative points for individual players, reviews their histories, and can correct an entry. The current game persists in the browser between visits.

## Capabilities and Constraints

- Supports setup and play for 2–5 players, including player names and avatars.
- Records positive and negative score changes, with per-player history and undo.
- Exactly 101 or −101 resets that player's score to zero.
- A score greater than 101 or less than −101 makes that player lose and ends the current game immediately; other players do not continue.
- Stores the current game only in the active browser profile using local storage. Clearing site data removes the saved game.
- The product is for private use; it is not a public or shared online service.

## Evidence on Hand

- The implementation and Russian UI copy are in this repository.
- A card-stack illustration is available at `public/images/playing-cards.png`.
- No external testimonials, customer claims, benchmarks, pricing, or public proof assets are on hand.

## Product Principles

1. Keep score entry fast enough to use between deals at the table.
2. Make the game state and every scoring outcome easy to verify at a glance.
3. Preserve the agreed 101 threshold rules exactly.
4. Keep the game private to the device and usable without an account or network service.
