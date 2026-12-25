/* QuorumVault wallet island: real RainbowKit + wagmi (loaded via import map).
   Injected wallets and Coinbase Wallet connect with no extra setup.
   WalletConnect QR wallets (MetaMask, Rainbow, WalletConnect) activate when
   a Reown project id is set in DEFAULT_PROJECT_ID below, or supplied through
   window.QV_WALLETCONNECT_PROJECT_ID, localStorage qv-wc-project-id, or a
   ?wc= link parameter. Until then the connect modal in index.html routes
   phone users through wallet app deep links plus a scan code, so connecting
   never depends on a browser extension. */
const DEFAULT_PROJECT_ID = '';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  WagmiProvider, createConfig, http, useAccount, useBalance,
  useReadContracts, useSignMessage, useDisconnect, useSwitchChain,
} from 'wagmi';
import { mainnet, base, arbitrum, polygon } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  RainbowKitProvider, ConnectButton, connectorsForWallets,
  useConnectModal, useAccountModal, useChainModal, lightTheme, darkTheme,
} from '@rainbow-me/rainbowkit';
import {
  injectedWallet, metaMaskWallet, coinbaseWallet, rainbowWallet, walletConnectWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { erc20Abi, formatUnits } from 'viem';

const h = React.createElement;
const projectId =
  DEFAULT_PROJECT_ID ||
  window.QV_WALLETCONNECT_PROJECT_ID ||
  new URLSearchParams(location.search).get('wc') ||
  localStorage.getItem('qv-wc-project-id') || '';
if (projectId) localStorage.setItem('qv-wc-project-id', projectId);
window.qvWalletConnectQr = !!projectId;

const walletList = projectId
  ? [metaMaskWallet, rainbowWallet, coinbaseWallet, walletConnectWallet, injectedWallet]
  : [injectedWallet, coinbaseWallet];

const connectors = connectorsForWallets(
  [{ groupName: 'Connect to QuorumVault', wallets: walletList }],
  { appName: 'QuorumVault', projectId: projectId || 'quorumvault' },
);
const config = createConfig({
  connectors,
  chains: [mainnet, base, arbitrum, polygon],
  transports: { [mainnet.id]: http(), [base.id]: http(), [arbitrum.id]: http(), [polygon.id]: http() },
  ssr: false,
});
const queryClient = new QueryClient();

const TOKENS = {
  1: [['USDC', '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6], ['USDT', '0xdAC17F958D2ee523a2206206994597C13D831ec7', 6], ['DAI', '0x6B175474E89094C44Da98b954EedeAC495271d0F', 18], ['WETH', '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', 18]],
  8453: [['USDC', '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', 6], ['DAI', '0x50c5725949A6f0c72E6C4a641F24049A917DB0Cb', 18], ['WETH', '0x4200000000000000000000000000000000000006', 18]],
  42161: [['USDC', '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', 6], ['USDT', '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', 6], ['DAI', '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1', 18], ['WETH', '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1', 18]],
  137: [['USDC', '0x3c499c542cEF5E11F60c0dF68fB6a49E57ac88c9', 6], ['USDT', '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', 6], ['DAI', '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063', 18], ['WMATIC', '0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270', 18]],
};
const short = a => (a ? a.slice(0, 6) + '...' + a.slice(-4) : '');

function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light');
  useEffect(() => {
    const ob = new MutationObserver(() => setTheme(document.documentElement.dataset.theme || 'light'));
    ob.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => ob.disconnect();
  }, []);
  return theme;
}

function Bridge() {
  const { address, chainId, isConnected, connector } = useAccount();
  const { data: bal } = useBalance({ address, chainId, query: { enabled: !!address, refetchInterval: 15000 } });
  const { signMessageAsync } = useSignMessage();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();
  const { openConnectModal } = useConnectModal();
  const { openAccountModal } = useAccountModal();
  const { openChainModal } = useChainModal();

  useEffect(() => {
    window.qvWallet = {
      address: address || null, chainId: chainId || null, connected: !!isConnected,
      connector: connector ? connector.name : null,
      balance: bal ? bal.formatted : null, symbol: bal ? bal.symbol : null,
    };
    window.dispatchEvent(new CustomEvent('qv:wallet', { detail: window.qvWallet }));
  }, [address, chainId, isConnected, connector, bal]);

  useEffect(() => {
    window.qvRainbowReady = true;
    window.qvOpenConnect = () => { if (openConnectModal) openConnectModal(); };
    window.qvOpenAccount = () => { if (openAccountModal) openAccountModal(); };
    window.qvOpenChain = () => { if (openChainModal) openChainModal(); };
    window.qvDisconnect = () => disconnect();
    window.qvSwitchChain = id => switchChain({ chainId: id });
    window.qvSign = async message => signMessageAsync({ message });
  }, [openConnectModal, openAccountModal, openChainModal, disconnect, switchChain, signMessageAsync]);

  useEffect(() => {
    const open = () => {
      if (isConnected) { if (openAccountModal) openAccountModal(); }
      else if (openConnectModal) openConnectModal();
    };
    window.addEventListener('qv:connect', open);
    return () => window.removeEventListener('qv:connect', open);
  }, [isConnected, openConnectModal, openAccountModal]);
  return null;
}

function HeaderButton() {
  return h(ConnectButton.Custom, null, ({ account, chain, openAccountModal, openChainModal, openConnectModal, mounted }) => {
    if (!mounted) return h('button', { className: 'wallet', type: 'button' }, h('span',{className:'rkdot'}), 'Connect');
    if (!account) return h('button', { className: 'wallet', type: 'button', onClick: openConnectModal }, h('span',{className:'rkdot'}), 'Connect');
    return h('span', { className: 'qv-connected' },
      h('button', { className: 'wallet connected qv-chainbtn', type: 'button', onClick: openChainModal, title: 'Switch network' },
        h('span', { className: 'dot' }), chain ? chain.name : 'Network'),
      h('button', { className: 'wallet connected', type: 'button', onClick: openAccountModal, title: 'Wallet connected. Tap for account and balances' },
        h('span', { className: 'dot' }),
        (account.displayBalance ? account.displayBalance + ' · ' : '') + short(account.address)));
  });
}

function Balances() {
  const { address, chainId, isConnected, chain, connector } = useAccount();
  const { data: bal, isLoading } = useBalance({ address, chainId, query: { enabled: !!address, refetchInterval: 15000 } });
  const tokens = TOKENS[chainId] || [];
  const { data: tokenBals } = useReadContracts({
    contracts: tokens.map(([, addr]) => ({ address: addr, abi: erc20Abi, functionName: 'balanceOf', args: [address], chainId })),
    query: { enabled: !!address && tokens.length > 0, refetchInterval: 30000 },
  });
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();

  if (!isConnected) {
    return h('div', null,
      h('p', { className: 'qv-muted' }, 'No wallet connected yet. Connect with RainbowKit and your balances load here in real time: native token plus USDC, USDT, DAI and wrapped ETH on Ethereum, Base, Arbitrum and Polygon.'),
      h('div', { className: 'ctas' },
        h('button', { className: 'btn primary', type: 'button', onClick: () => openConnectModal && openConnectModal() }, 'Connect with RainbowKit')));
  }
  return h('div', null,
    h('p', { className: 'qv-connected-line' },
      h('span', { className: 'dot' }), ' ', h('b', null, 'Connected'),
      (connector ? ' via ' + connector.name : '') + ' · ', h('b', null, short(address)),
      ' on ', h('b', null, chain ? chain.name : String(chainId))),
    h('div', { className: 'qv-balances' },
      h('div', { className: 'qv-bal' },
        h('small', null, bal ? bal.symbol : 'Native'),
        h('b', null, isLoading ? 'Loading' : bal ? Number(bal.formatted).toFixed(5) : '0'),
        h('span', null, 'Native balance')),
      tokens.map(([sym, , dec], i) => {
        const r = tokenBals && tokenBals[i];
        const v = r && r.status === 'success' ? Number(formatUnits(r.result, dec)) : null;
        return h('div', { className: 'qv-bal', key: sym },
          h('small', null, sym),
          h('b', null, v === null ? '...' : v.toLocaleString(undefined, { maximumFractionDigits: 4 })),
          h('span', null, sym + ' balance'));
      })),
    h('div', { className: 'ctas' },
      h('button', { className: 'btn', type: 'button', onClick: () => window.qvOpenAccount && window.qvOpenAccount() }, 'Account'),
      h('button', { className: 'btn', type: 'button', onClick: () => window.qvOpenChain && window.qvOpenChain() }, 'Switch network'),
      h('button', { className: 'btn', type: 'button', onClick: () => disconnect() }, 'Disconnect')));
}

function App(props) {
  const theme = useTheme();
  return h(WagmiProvider, { config },
    h(QueryClientProvider, { client: queryClient },
      h(RainbowKitProvider, {
        theme: theme === 'dark'
          ? darkTheme({ accentColor: '#6d5cff', borderRadius: 'large' })
          : lightTheme({ accentColor: '#6d5cff', borderRadius: 'large' }),
        modalSize: 'compact',
      }, h(Bridge), props.children)));
}

const headerEl = document.getElementById('rkHeader');
if (headerEl) createRoot(headerEl).render(h(App, null, h(HeaderButton)));
const balEl = document.getElementById('rkBalances');
if (balEl) createRoot(balEl).render(h(App, null, h(Balances)));
