# QuorumVault writeup

## Problem
DAO and startup treasuries sit idle or chase yield with one bot and no accountable reasoning. A single agent can be wrong silently. Signers need a decision they can inspect before funds move.

## Solution
QuorumVault convenes five specialist agents. Scout finds yield, Risk guards drawdown, Liquidity measures exit depth, Compliance checks policy, Executor prepares routing. Each votes with a reason and a confidence score. Four of five form quorum. A human signer signs the sealed receipt with their own wallet.

## Demo flow
Connect wallet and see address, balance, network and block update in real time. Pick a treasury preset or set amount, risk and goal. Convene council from the liquid dock. Read five votes. Inspect allocation, chain exposure and pool explorer. Watch the chain flow map, projection, scenarios, drift and exit ladder. Sign the decision receipt, export JSON or the multisig proposal, share a link that restores the mandate.

## Technical
Pure JavaScript engine for allocation scoring, council votes, stress modelling, projection, scenarios, drift, exit ladder, proposal building and receipt hashing. Light first frontend with dark switch, liquid glass dock, animated chain network and flow canvases, live prices from DefiLlama, public RPC block heights for Ethereum, Base, Arbitrum and Polygon, EIP-6963 wallet discovery in a RainbowKit style modal, account and chain change listeners, network switching and personal_sign receipt signing. Engine covered by 17 node tests.

## Proof and roadmap
Proof today: full mandate to receipt flow, quorum logic, stress model, live wallet with real time balance and chain, receipt signing, network switching, live prices and blocks, projection, exit ladder, exports, share and save, tests.
Next: RainbowKit React shell with WalletConnect project id, live pool feeds, volatility streams, multisig submission, pre signature simulation.

## Links
Live https://quorumvault-zyrelyx.vercel.app
Repository https://github.com/Cryptdon80/quorumvault-zyrelyx
Demo video link added in Devpost.
