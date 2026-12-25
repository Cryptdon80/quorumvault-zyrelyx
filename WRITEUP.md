# QuorumVault writeup

## Problem
DAO and startup treasuries sit idle or chase yield with one bot and no accountable reasoning. A single agent can be wrong silently. Signers need a decision they can inspect before funds move.

## Solution
QuorumVault convenes five specialist agents. Scout finds yield, Risk guards drawdown, Liquidity measures exit depth, Compliance checks policy, Executor prepares routing. Each votes with a reason. Four of five form quorum. A human signer confirms the sealed receipt.

## Demo flow
Set amount, risk and goal. Convene council. Read five votes. Inspect allocation weights, target APY, liquidity score and stress loss. Export the decision receipt JSON. Connect wallet in a Web3 browser.

## Technical
Pure JavaScript engine for allocation scoring, council votes, stress modelling and receipt hashing. Static frontend with shrinking navigation, animated live icons, solid 3D vault, responsive fintech layout, reduced motion support. Engine covered by node tests.

## Proof and roadmap
Proof today: full mandate to receipt flow, quorum logic, stress model, export, wallet path, tests.
Next: live pool feeds, volatility streams, multisig proposal generation, pre signature simulation.

## Links
Live, repository and demo video added at deploy time.
