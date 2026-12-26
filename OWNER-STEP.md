# QuorumVault owner step: Reown project ID for WalletConnect relay QR

Wallet app links, the MetaMask scan code and RainbowKit browser wallets work in this release. The WalletConnect relay QR activates with a free Reown project ID. This step belongs to the account owner.

1. Go to cloud.reown.com and sign in.
2. Create a project named QuorumVault.
3. Copy the project ID. It is a public client identifier, safe to place in wallet.js.
4. Set the project ID in wallet.js where the WalletConnect configuration reads it, redeploy to the Vercel project, then open Connect on a phone and confirm the QR option appears.
5. Send back one confirmation: QR visible and a wallet connects through it.

No seed phrase, private key or password is needed for this step.
