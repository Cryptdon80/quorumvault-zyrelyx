# QuorumVault

Five agents. One treasury decision.

QuorumVault is a multi agent Web3 treasury council for Zyrelyx Global AI Hackathon. Connect a real wallet, set amount, risk mandate, goal and stress shock. Scout, Risk, Liquidity, Compliance and Executor debate from specialist lenses, vote with reasons, produce an allocation with an exit plan, and seal a decision receipt a human signer can sign with their wallet.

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

17 tests cover allocation, council, stress, receipt, projection, scenarios, chain exposure, exit ladder, goal compare, drift and multisig proposal.

## Architecture

- `engine.js` pure allocation, council, stress, receipt, projection, scenario, drift, exit ladder and proposal logic.
- `index.html` light first design with dark switch, liquid glass bottom dock with centre convene action, new gradient quorum logo, animated chain network canvas, flow map from chains through agents to signer, live prices, public RPC block heights, pool explorer, projection chart and proof tools.
- Wallet layer uses EIP-6963 multi wallet discovery plus injected providers in a RainbowKit style connect modal. Account and chain changes update balance, network and block in real time. Network switching, receipt signing with personal_sign and disconnect are wired. A full RainbowKit React build needs a WalletConnect project id, the modal and provider layer are structured to swap in.
- Live prices come from the DefiLlama coins API. Chain blocks and gas come from public RPC endpoints for Ethereum, Base, Arbitrum and Polygon, with automatic retry states.

## Features

Treasury presets, mandate tuning, agent confidence meters, council debate, allocation donut, chain exposure, sortable pool explorer, wallet panel, live activity feed, 12 month projection with monthly top ups, bear base bull scenarios, goal compare, rebalance drift trades, exit ladder, signer threshold, receipt JSON export, multisig proposal export, share link that restores the mandate, saved mandates on device.

## Proof and roadmap

Proof today: mandate to allocation flow, five agent votes with reasons, quorum count, stress model, sealed receipt, wallet connection with real time balance and chain, receipt signing, network switching, live prices, public RPC blocks, projection, exit ladder, exports, tested engine.

Next release: RainbowKit React shell with WalletConnect project id, live pool APY and depth feeds, onchain volatility streams, multisig proposal submission from the receipt, transaction simulation before signature.

## Submission

Zyrelyx Global AI Hackathon, deadline 31 Dec 2026 16:15 GMT+1. Live https://quorumvault-zyrelyx.vercel.app and repository https://github.com/Cryptdon80/quorumvault-zyrelyx

## 25 Dec market desk
Compact Connect at far right with theme switch. Live Kraken candlestick charts BTC ETH SOL BNB, 15m 1H 4H 1D, price change range volume, order book depth and Scout market read, auto refresh 30s.
