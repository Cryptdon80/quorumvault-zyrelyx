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

37 tests cover allocation, council, stress, receipt, projection, scenarios, chain exposure, exit ladder, goal compare, drift, multisig proposal, policy, trace, red team, proof links, threat model, live price parsing and signer rehearsal seal. Earlier line: 33 tests cover allocation, council, stress, receipt, projection, scenarios, chain exposure, exit ladder, goal compare, drift and multisig proposal.

## Architecture

- `engine.js` pure allocation, council, stress, receipt, projection, scenario, drift, exit ladder and proposal logic.
- `index.html` light first design with dark switch, liquid glass bottom dock where each item opens its own page (Home, Agents, Council centre action, Analyze, Proof) with hash routing, new gradient quorum logo, animated chain network canvas, flow map from chains through agents to signer, a rotating 3D quorum vault cube with one face per agent plus the signer, public RPC block heights, pool explorer, treasury projection and proof tools.
- `wallet.js` is a real RainbowKit plus wagmi wallet island (React, loaded through an import map). Header Connect opens the connect modal: wallet app links open QuorumVault inside MetaMask, Coinbase Wallet or Trust Wallet for approval on any phone browser, a scan code opens QuorumVault in MetaMask from a computer, and RainbowKit handles browser wallets. Connected state shows a green dot, network, balance and short address in the header, hero card and wallet panel. The Balances panel on the Analyze page loads native balance plus USDC, USDT, DAI and wrapped ETH on Ethereum, Base, Arbitrum and Polygon in real time. Account and chain changes update everywhere. Network switching, receipt signing and disconnect run through wagmi. Wallet app links, the MetaMask scan code and RainbowKit browser wallets work in this release. WalletConnect relay QR activates when a Reown project ID is configured in `wallet.js`.
- Chain blocks and gas come from public RPC endpoints for Ethereum, Base, Arbitrum and Polygon, with automatic retry states.

## Features

Treasury presets, mandate tuning, agent confidence meters, council debate, allocation donut, chain exposure, sortable pool explorer, wallet panel, live activity feed, 12 month projection with monthly top ups, bear base bull scenarios, goal compare, rebalance drift trades, exit ladder, signer threshold, receipt JSON export, multisig proposal export, share link that restores the mandate, saved mandates on device.

## Proof and roadmap

Release scope, signer rehearsal: live wallet connection, public RPC block and gas reads, balances, network switching and receipt message signing run today. Treasury sleeves, target APY, stress loss and projection run on the mandate model. Executor stages tranches and a multisig proposal file, and the human signer approves before funds move.

Verifiable chain proof: the Proof page links each chain to its public explorer block list, explorer home and public RPC endpoint, and a loaded block height links to that block on the explorer. Ethereum https://etherscan.io/blocks with https://cloudflare-eth.com, Base https://basescan.org/blocks with https://mainnet.base.org, Arbitrum https://arbiscan.io/blocks with https://arb1.arbitrum.io/rpc, Polygon https://polygonscan.com/blocks with https://polygon-bor-rpc.publicnode.com.

Threat model: seven threats on the Proof page covering signer authority, concentration, exit liquidity, chain availability, runaway automation, signer availability and receipt integrity, each with its control and inspectable signal.

Next release: Sepolia and Base Sepolia testnet rehearsal with Safe test proposals and simulation checked against the sealed receipt, then approved pool connections after testnet policy checks pass.

## Submission

Zyrelyx Global AI Hackathon, deadline 31 Dec 2026 16:15 GMT+1. Live https://quorumvault-zyrelyx.vercel.app and repository https://github.com/Cryptdon80/quorumvault-zyrelyx


## 25 Dec agent control room
Agents page now carries autonomy modes (Observe, Propose, Stage for signer), policy as code with seven live checks and score, an eight step agent trace from intake to reconciliation with the human signer step waiting, a kill switch that halts council run and staging, trace JSON export, and a six attack red team eval (yield spike, liquidity freeze, chain outage, prompt injection, runaway loop, signer unavailable). Engine tests now 33.

## 25 Dec quorum vault 3D

Home carries a rotating solid 3D quorum vault cube: Scout, Risk, Liquidity, Compliance and Executor on five faces, the human signer on the sixth, orbit rings and live mandate, quorum, target and receipt stats beside it. Tap an agent and the vault turns to that face. Wallet connection, balances, dock pages, control room and sealed receipt flow are unchanged.

## 25 Dec review fix round
Proof page now carries the signer rehearsal release scope (live wallet and chain reads, modelled sleeves, Sepolia and Base Sepolia testnet rehearsal next), verifiable explorer and public RPC proof links for Ethereum, Base, Arbitrum and Polygon with loaded block heights linking to the explorer block, and a seven item threat model with controls and inspectable signals. Executor wording is consistent everywhere: Executor stages, the human signer approves. Wallet app links, the MetaMask scan code and RainbowKit browser wallets work in this release, and WalletConnect relay QR activates when a Reown project ID is configured. Engine covered by 33 node tests.

## 25 Dec live prices

Home carries live price cards for BTC, ETH, SOL, BNB, XRP, ADA, DOGE and LINK beside the quorum vault. Each card shows spot price in USD, 24 hour change and, where the feed provides it, the 24 hour range. Prices refresh every 30 seconds with a manual refresh button, the feed name and update time stay visible, and cards keep their last values while a feed reconnects. CoinGecko is the first public feed, with Kraken then Binance as fallback. Engine covered by 33 node tests.

## 26 Dec elite update: Signer Rehearsal seal

Proof page now opens with Signer Rehearsal. One tap recounts the quorum, checks weights sum to 100, sleeve and chain caps, policy score, signer threshold and kill switch, anchors the seal to the live Ethereum block height with an Etherscan block link, and shows the exact payload a signer signs. The seal binds mandate, votes, weights, policy score, threshold and block height. Change amount, risk, goal or threshold after sealing and the seal reads stale with the changed fields named, so a signer never approves a plan that moved under them. Engine functions rehearsal and verifyRehearsal. Tests: 37 engine tests plus the reviewfix2 page test.

Live prices stay as cards with spot, 24 hour change and range. No chart.
Owner step for WalletConnect relay QR: create a free Reown project ID and set it in wallet.js. Wallet app links, the MetaMask scan code and RainbowKit browser wallets work in this release.

3D mechanism: the hero carries a solid rotating quorum cube on the first mobile screen, one face per agent plus the human signer, ahead of the full rotating vault section. Tap the cube to name each face. Transform only animation, pauses off screen through IntersectionObserver, static angled fallback under prefers-reduced-motion. Light first design, theme switch, dock pages and live price cards preserved. No chart.


## 26 Dec council contrast fix

Council floor, agent cards, control room and rehearsal surfaces use solid light and dark backgrounds with text and icon colours at 4.5 to 1 contrast or better, verified by `node tests/contrast.test.mjs`. Signer Rehearsal seal, live prices, dock, first screen 3D cube and theme switch preserved.
