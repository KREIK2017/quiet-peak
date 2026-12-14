# Ліцензії залежностей

Проєкт використовує такі зафіксовані пакети:

- Three.js 0.187.0 — MIT, https://github.com/mrdoob/three.js
- chess.js 1.4.0 — BSD-2-Clause, https://github.com/jhlywa/chess.js
- Stockfish.js / Stockfish 19.0.2 — GPL-3.0, https://github.com/nmrugg/stockfish.js
- mp4-muxer 5.2.2 — MIT, https://github.com/Vanilagy/mp4-muxer
- Vite 7.2.7 — MIT
- TypeScript 5.9.3 — Apache-2.0
- Vitest 5.1.1 — MIT
- Playwright 1.65.1 — Apache-2.0

Бінарні файли `stockfish-19-lite-single.js` і `stockfish-19-lite-single.wasm` копіюються без змін із npm-пакета `stockfish@19.0.2`. Копія GPL знаходиться у `licenses/Stockfish-Copying.txt`.

Відповідний вихідний код Stockfish.js доступний у репозиторії автора: https://github.com/nmrugg/stockfish.js/releases/tag/Stockfish-sf_19. Джерело конкретної npm-версії також можна отримати командою `npm pack stockfish@19.0.2` та за посиланням `repository` у її `package.json`. Локальних модифікацій рушія немає; змінено лише шлях завантаження готового Worker у застосунку.
