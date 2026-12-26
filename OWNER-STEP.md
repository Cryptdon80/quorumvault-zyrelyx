# QuorumVault wallet QR: direct alternative, no project ID (26 Dec 2026)

No Reown account or WalletConnect project ID is needed for the phone QR flow.

- Connect dialog (desktop): pick MetaMask, Trust or Coinbase in `direct-qr.js`; a QR is generated locally in the browser with `qr.js` (free, no relay, no account).
- The QR encodes that wallet's deep link to `/?connect=1#/analyze`, opening QuorumVault inside the wallet app's own browser.
- There, the injected EIP-1193 provider connects after the user approves in the wallet. A Copy direct link button is included.
- Desktop browser wallets keep working through the injected provider / RainbowKit.

Note: this is a direct deep-link QR alternative, not the WalletConnect relay protocol. A true WalletConnect `wc:` relay QR cannot run without a Reown project ID, so it is no longer required or promised.

No seed phrase, private key or password is ever needed.
