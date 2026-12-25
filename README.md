# QuorumVault

Five agents. One treasury decision.

QuorumVault is a multi agent Web3 treasury council for Zyrelyx Global AI Hackathon. A user sets amount, risk mandate, goal and stress shock. Scout, Risk, Liquidity, Compliance and Executor debate from specialist lenses, vote with reasons, produce an allocation with an exit plan, and seal a decision receipt for a human signer.

## Run

Open `index.html` through any static server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Test

```bash
node test.mjs
```

## Architecture

- `engine.js` pure allocation, council, stress and receipt logic.
- `index.html` shrinking navigation, live animated SVG icons, solid 3D vault cube, council floor, allocation donut, proof receipt and JSON export.
- Wallet button uses `window.ethereum` when a Web3 browser is present, with a sample treasury path otherwise.

## Proof and roadmap

Proof today: mandate to allocation flow, five agent votes with reasons, quorum count, stress model, sealed receipt, JSON export, wallet connection path, tested engine.

Next release: live pool APY and depth feeds, onchain volatility streams, multisig proposal generation from the receipt, transaction simulation before signature.

## Submission

Zyrelyx Global AI Hackathon, deadline 31 Dec 2026 16:15 GMT+1. Live link, repository and demo video are added at deploy time.
