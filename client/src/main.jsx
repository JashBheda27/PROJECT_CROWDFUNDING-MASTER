import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import {
  ThirdwebProvider,
  useActiveWallet,
  useDisconnect,
} from "thirdweb/react";
import { createThirdwebClient } from "thirdweb";
import { defineChain, sepolia } from "thirdweb/chains";
import { BrowserRouter } from "react-router-dom";
import { StateContextProvider } from "./context";
import { EthPriceProvider } from "./context/EthPriceContext";
import "./index.css";

// Create Thirdweb client
const client = createThirdwebClient({
  clientId: import.meta.env.VITE_THIRDWEB_CLIENT_ID,
});

// Define Hardhat local chain
const hardhat = defineChain({
  id: 31337,
  rpc: "http://127.0.0.1:8545",
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
});

// Disconnect previously connected wallet on application startup
const WalletSessionReset = () => {
  const wallet = useActiveWallet();
  const { disconnect } = useDisconnect();
  const hasDisconnected = useRef(false);

  useEffect(() => {
    if (wallet && !hasDisconnected.current) {
      hasDisconnected.current = true;
      disconnect(wallet);
      console.log("Previous wallet session disconnected.");
    }
  }, [wallet, disconnect]);
  return null;
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThirdwebProvider
        client={client}
        supportedChains={[sepolia, hardhat]}>
        <StateContextProvider>
          <EthPriceProvider>
            <App />
          </EthPriceProvider>
        </StateContextProvider>
      </ThirdwebProvider>
    </BrowserRouter>
  </React.StrictMode>
);