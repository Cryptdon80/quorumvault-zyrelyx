# QuorumVault writeup

## Problem
DAO and startup treasuries sit idle or chase yield with one bot and no accountable reasoning. A single agent can be wrong silently. Signers need a decision they can inspect before funds move.

## Solution
QuorumVault convenes five specialist agents. Scout finds yield, Risk guards drawdown, Liquidity measures exit depth, Compliance checks policy, Executor prepares routing. Each votes with a reason and a confidence score. Four of five form quorum. A human signer signs the sealed receipt with their own wallet.

## Demo flow
Tap Connect and pick your wallet app: MetaMask, Coinbase Wallet and Trust Wallet open QuorumVault inside the wallet for approval, a scan code pairs a phone wallet from a computer, and RainbowKit covers browser wallets. The connected chip, address, network and balances update in real time. Move through the dock pages: Home, Agents, Council, Analyze with balances, Proof. Pick a treasury preset or set amount, risk and goal. Convene council from the liquid dock. Read five votes. Inspect allocation, chain exposure and pool explorer. Watch the chain flow map, projection, scenarios, drift and exit ladder. Sign the decision receipt, export JSON or the multisig proposal, share a link that restores the mandate.

## Technical
Pure JavaScript engine for allocation scoring, council votes, stress modelling, projection, scenarios, drift, exit ladder, proposal building and receipt hashing. Light first frontend with dark switch, liquid glass dock, animated chain network and flow canvases, a rotating 3D quorum vault cube, public RPC block heights for Ethereum, Base, Arbitrum and Polygon, RainbowKit plus wagmi wallet island with connected state, native and stablecoin balances across four chains, account and chain change listeners, network switching and receipt signing. Dock navigation routes to separate Home, Agents, Council, Analyze and Proof pages. Engine covered by 22 node tests.

## Proof and roadmap
Proof today: full mandate to receipt flow, quorum logic, stress model, live wallet with real time balance and chain, receipt signing, network switching, public RPC blocks, projection, exit ladder, exports, share and save, tests.
Next: approved pool integrations, multisig submission, pre signature simulation.

## Links
Live https://quorumvault-zyrelyx.vercel.app
Repository https://github.com/Cryptdon80/quorumvault-zyrelyx
Demo video link added in Devpost.

## 25 Dec agent control room update
Research into multi agent treasury governance pointed at one pattern: agents propose, a deterministic policy layer disposes, humans approve irreversible steps, and every step leaves a trace. QuorumVault now shows that pattern on the Agents page. Autonomy modes Observe, Propose and Stage for signer set how far the council may go. Seven policy checks run live (quorum, sleeve cap, liquidity floor, risk band, chain cap, signer gate, kill switch) with a policy score. An eight step trace records intake, each specialist tool, policy verdict, staging, the waiting human signer step and reconciliation, exportable as JSON. A kill switch halts council run and staging in one tap while the audit trace stays readable. A red team eval runs six attacks and shows the control that contains each one. Engine covered by 22 node tests.

## 25 Dec quorum vault 3D

Home carries a rotating solid 3D quorum vault cube: Scout, Risk, Liquidity, Compliance and Executor on five faces, the human signer on the sixth, orbit rings and live mandate, quorum, target and receipt stats beside it. Tap an agent and the vault turns to that face. Wallet connection, balances, dock pages, control room and sealed receipt flow are unchanged.

## 25 Dec wallet connect update

Connecting no longer depends on a browser extension. The connect modal offers MetaMask, Coinbase Wallet and Trust Wallet app links that open QuorumVault inside the wallet for approval, a scan code that pairs a phone wallet from a computer, browser wallets detected on the page, and the RainbowKit modal. Arriving from a wallet app link prompts the connection automatically, then connected state, balances, network switching and receipt signing run as before.
