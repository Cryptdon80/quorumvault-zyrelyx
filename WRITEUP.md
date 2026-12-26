# QuorumVault writeup

## Problem
DAO and startup treasuries sit idle or chase yield with one bot and no accountable reasoning. A single agent can be wrong silently. Signers need a decision they can inspect before funds move.

## Solution
QuorumVault convenes five specialist agents. Scout finds yield, Risk guards drawdown, Liquidity measures exit depth, Compliance checks policy, Executor stages tranches. Each votes with a reason and a confidence score. Four of five form quorum. A human signer signs the sealed receipt with their own wallet.

## Demo flow
Tap Connect and pick your wallet app: MetaMask, Coinbase Wallet and Trust Wallet open QuorumVault inside the wallet for approval, a scan code opens QuorumVault in MetaMask from a computer, and RainbowKit covers browser wallets. The connected chip, address, network and balances update in real time. Move through the dock pages: Home, Agents, Council, Analyze with balances, Proof. Pick a treasury preset or set amount, risk and goal. Convene council from the liquid dock. Read five votes. Inspect allocation, chain exposure and pool explorer. Watch the chain flow map, projection, scenarios, drift and exit ladder. Sign the decision receipt, export JSON or the multisig proposal, share a link that restores the mandate.

## Technical
Pure JavaScript engine for allocation scoring, council votes, stress modelling, projection, scenarios, drift, exit ladder, proposal building and receipt hashing. Light first frontend with dark switch, liquid glass dock, animated chain network and flow canvases, a rotating 3D quorum vault cube, public RPC block heights for Ethereum, Base, Arbitrum and Polygon, RainbowKit plus wagmi wallet island with connected state, native and stablecoin balances across four chains, account and chain change listeners, network switching and receipt signing. Dock navigation routes to separate Home, Agents, Council, Analyze and Proof pages. Engine covered by 33 node tests.

## Proof and roadmap
Release scope, signer rehearsal: live wallet connection, public RPC block and gas reads, balances, network switching and receipt message signing run today. Treasury sleeves, target APY, stress loss and projection run on the mandate model. Executor stages tranches and a multisig proposal file, and the human signer approves before funds move.
Verifiable chain proof: the Proof page links Ethereum, Base, Arbitrum and Polygon to public explorer block lists and public RPC endpoints, and a loaded block height links to that block on the explorer.
Threat model: seven threats on the Proof page covering signer authority, concentration, exit liquidity, chain availability, runaway automation, signer availability and receipt integrity, each with its control and inspectable signal.
Next: Sepolia and Base Sepolia testnet rehearsal with Safe test proposals and simulation checked against the sealed receipt, then approved pool connections after testnet policy checks pass.

## Links
Live https://quorumvault-zyrelyx.vercel.app
Repository https://github.com/Cryptdon80/quorumvault-zyrelyx
Demo video link added in Devpost.

## 25 Dec agent control room update
Research into multi agent treasury governance pointed at one pattern: agents propose, a deterministic policy layer disposes, humans approve irreversible steps, and every step leaves a trace. QuorumVault now shows that pattern on the Agents page. Autonomy modes Observe, Propose and Stage for signer set how far the council may go. Seven policy checks run live (quorum, sleeve cap, liquidity floor, risk band, chain cap, signer gate, kill switch) with a policy score. An eight step trace records intake, each specialist tool, policy verdict, staging, the waiting human signer step and reconciliation, exportable as JSON. A kill switch halts council run and staging in one tap while the audit trace stays readable. A red team eval runs six attacks and shows the control that contains each one. Engine covered by 33 node tests.

## 25 Dec quorum vault 3D

Home carries a rotating solid 3D quorum vault cube: Scout, Risk, Liquidity, Compliance and Executor on five faces, the human signer on the sixth, orbit rings and live mandate, quorum, target and receipt stats beside it. Tap an agent and the vault turns to that face. Wallet connection, balances, dock pages, control room and sealed receipt flow are unchanged.

## 25 Dec wallet connect update

Connecting no longer depends on a browser extension. The connect modal offers MetaMask, Coinbase Wallet and Trust Wallet app links that open QuorumVault inside the wallet for approval, a scan code that opens QuorumVault in MetaMask from a computer, browser wallets detected on the page, and the RainbowKit modal. Arriving from a wallet app link prompts the connection automatically, then connected state, balances, network switching and receipt signing run as before.

## 25 Dec review fix round
Proof page now carries the signer rehearsal release scope (live wallet and chain reads, modelled sleeves, Sepolia and Base Sepolia testnet rehearsal next), verifiable explorer and public RPC proof links for Ethereum, Base, Arbitrum and Polygon with loaded block heights linking to the explorer block, and a seven item threat model with controls and inspectable signals. Executor wording is consistent everywhere: Executor stages, the human signer approves. Wallet app links, the MetaMask scan code and RainbowKit browser wallets work in this release, and WalletConnect relay QR activates when a Reown project ID is configured. Engine covered by 33 node tests.

## 25 Dec live prices update
Home now carries live price cards for BTC, ETH, SOL, BNB, XRP, ADA, DOGE and LINK beside the quorum vault: spot price, 24 hour change, range where the feed provides it, feed name and update time, refreshed every 30 seconds from public feeds with CoinGecko first and Kraken then Binance as fallback. Cards keep their last values while a feed reconnects. Engine covered by 33 node tests.

## 26 Dec update: Signer Rehearsal seal

QuorumVault now rehearses the signature before anyone signs. On the Proof page, one tap recounts the quorum from the five votes, verifies weights sum to 100, checks sleeve and chain caps against policy, confirms the signer threshold and kill switch state, anchors the seal to the live Ethereum block height linked on Etherscan, and prints the exact payload the signer signs. The seal binds mandate, votes, weights, policy score, threshold and block height into one code. Move any mandate input after sealing and the seal reads stale with the changed fields named. Executor stages at every step and the human signer approves. Engine covered by 37 tests.

Live: https://quorumvault-zyrelyx.vercel.app
Repository: https://github.com/Cryptdon80/quorumvault-zyrelyx


## 26 Dec update: council contrast fix and signature proof demo

Council and agent cards now sit on solid surfaces in light and dark mode instead of translucent glass over the page gradients. Headings, body text, vote labels, confidence lines and every agent icon clear a 4.5 to 1 contrast ratio on their card, checked by an automated contrast test over both themes. The 3D quorum cube on the first screen, live price cards with no chart, the liquid dock and the light and dark switch are unchanged.

Signature proof demo, run it in this order. Open Council from the dock, set amount, risk and goal, convene the council and read the five votes with quorum. Open Proof and tap Run signer rehearsal: the seal recounts quorum, verifies weights sum to 100, checks sleeve and chain caps, confirms signer threshold and kill switch state, anchors to the live Ethereum block height linked on Etherscan and prints the exact payload the signer signs. Then return to Council, move the risk slider, and open Proof again: the seal reads stale with the changed fields named. Rehearse once more for a fresh seal. Executor stages at every step and the human signer approves. Engine covered by 37 tests plus the council contrast test.
