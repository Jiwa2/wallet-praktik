import React, { useState, useEffect } from "react";

function WalletConnector() {
  const [wallet, setWallet] = useState(null);
  const [networkStatus, setNetworkStatus] = useState("");
  const [balance, setBalance] = useState("0");
  const [error, setError] = useState("");

  // Connect Wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setWallet(accounts[0]);
        checkNetwork();
        getBalance(accounts[0]);
      } catch (err) {
        setError("User rejected connection");
      }
    } else {
      setError("Install MetaMask!");
    }
  };

  // Check Network
  const checkNetwork = async () => {
    try {
      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      if (chainId === "0xa869") { // Avalanche Fuji
        setNetworkStatus("✅ Avalanche Fuji");
      } else {
        setNetworkStatus("❌ Wrong Network");
      }
    } catch (err) {
      setError("Failed to get network");
    }
  };

  // Get Balance
  const getBalance = async (address) => {
    try {
      const balanceWei = await window.ethereum.request({
        method: "eth_getBalance",
        params: [address, "latest"]
      });
      setBalance((parseInt(balanceWei, 16) / 1e18).toFixed(4));
    } catch (err) {
      setError("Failed to get balance");
    }
  };

  // Listen account & chain changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => setWallet(accounts[0]));
      window.ethereum.on("chainChanged", () => window.location.reload());
    }
  }, []);

  // Shorten wallet
  const shortAddress = wallet ? wallet.slice(0, 6) + "..." + wallet.slice(-4) : "";

  return (
    <div style={{ marginTop: "20px" }}>
      <button 
        onClick={connectWallet} 
        disabled={!!wallet} 
        style={{ padding: "10px 20px", cursor: wallet ? "not-allowed" : "pointer" }}
      >
        {wallet ? "Wallet Connected" : "Connect Wallet"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {wallet && (
        <div style={{ marginTop: "20px" }}>
          <p>Wallet: {shortAddress} - Muhammad Jiwa Islamutidar (241011401525)</p>
          <p>Balance: {balance} AVAX</p>
          <p>Network: {networkStatus}</p>
          <p>Status: {wallet ? "Connected" : "Not Connected"}</p>
        </div>
      )}
    </div>
  );
}

export default WalletConnector;
