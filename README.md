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

22 tests cover allocation, council, stress, receipt, projection, scenarios, chain exposure, exit ladder, goal compare, drift and multisig proposal.

## Architecture

- `engine.js` pure allocation, council, stress, receipt, projection, scenario, drift, exit ladder and proposal logic.
- `index.html` light first design with dark switch, liquid glass bottom dock where each item opens its own page (Home, Agents, Council centre action, Analyze, Proof) with hash routing, new gradient quorum logo, animated chain network canvas, flow map from chains through agents to signer, a rotating 3D quorum vault cube with one face per agent plus the signer, public RPC block heights, pool explorer, treasury projection and proof tools.
- `wallet.js` is a real RainbowKit plus wagmi wallet island (React, loaded through an import map). Header Connect opens the connect modal: wallet app links open QuorumVault inside MetaMask, Coinbase Wallet or Trust Wallet for approval on any phone browser, a scan code pairs a phone wallet from a computer, and RainbowKit handles browser wallets. Connected state shows a green dot, network, balance and short address in the header, hero card and wallet panel. The Balances panel on the Analyze page loads native balance plus USDC, USDT, DAI and wrapped ETH on Ethereum, Base, Arbitrum and Polygon in real time. Account and chain changes update everywhere. Network switching, receipt signing and disconnect run through wagmi. WalletConnect QR wallets run through the same RainbowKit modal with the project configuration in `wallet.js`.
- Chain blocks and gas come from public RPC endpoints for Ethereum, Base, Arbitrum and Polygon, with automatic retry states.

## Features

Treasury presets, mandate tuning, agent confidence meters, council debate, allocation donut, chain exposure, sortable pool explorer, wallet panel, live activity feed, 12 month projection with monthly top ups, bear base bull scenarios, goal compare, rebalance drift trades, exit ladder, signer threshold, receipt JSON export, multisig proposal export, share link that restores the mandate, saved mandates on device.

## Proof and roadmap

Proof today: mandate to allocation flow, five agent votes with reasons, quorum count, stress model, sealed receipt, wallet connection with real time balance and chain, receipt signing, network switching, public RPC blocks, projection, exit ladder, exports, tested engine.

Next release: approved pool integrations, multisig proposal submission from the receipt, transaction simulation before signature.

## Submission

Zyrelyx Global AI Hackathon, deadline 31 Dec 2026 16:15 GMT+1. Live https://quorumvault-zyrelyx.vercel.app and repository https://github.com/Cryptdon80/quorumvault-zyrelyx


## 25 Dec agent control room
Agents page now carries autonomy modes (Observe, Propose, Stage for signer), policy as code with seven live checks and score, an eight step agent trace from intake to reconciliation with the human signer step waiting, a kill switch that halts council run and staging, trace JSON export, and a six attack red team eval (yield spike, liquidity freeze, chain outage, prompt injection, runaway loop, signer unavailable). Engine tests now 22.

## 25 Dec quorum vault 3D

Home carries a rotating solid 3D quorum vault cube: Scout, Risk, Liquidity, Compliance and Executor on five faces, the human signer on the sixth, orbit rings and live mandate, quorum, target and receipt stats beside it. Tap an agent and the vault turns to that face. Wallet connection, balances, dock pages, control room and sealed receipt flow are unchanged.
