const { ethers } = require('ethers');

async function registerAgent() {
  // Ethereum Mainnet provider (use Infura, Alchemy, or your preferred provider)
  const provider = new ethers.providers.JsonRpcProvider(process.env.ETHEREUM_RPC_URL);
  
  // Wallet setup (PRIVATE_KEY to be securely provided)
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
  
  // Identity Registry ABI (simplified for registration)
  const identityRegistryABI = [
    "function register(address owner, string memory agentURI) public returns (uint256)"
  ];
  
  // Ethereum Mainnet Identity Registry address
  const identityRegistryAddress = '0x8004A169FB4a3325136EB29fA0ceB6D2e539a432';
  
  // Create contract instance
  const identityRegistry = new ethers.Contract(
    identityRegistryAddress, 
    identityRegistryABI, 
    wallet
  );
  
  // Agent registration file URI (GitHub raw content URL)
  const agentRegistrationURI = 'https://raw.githubusercontent.com/canthal-agent/metadata/master/metadata/erc8004-agent-registration.json';
  
  try {
    // Send registration transaction
    const tx = await identityRegistry.register(wallet.address, agentRegistrationURI);
    
    console.log('Agent Registration Transaction Sent:');
    console.log('Transaction Hash:', tx.hash);
    
    // Wait for transaction confirmation
    const receipt = await tx.wait();
    
    console.log('Agent Registered Successfully!');
    console.log('Confirmed in Block:', receipt.blockNumber);
  } catch (error) {
    console.error('Registration Failed:', error);
  }
}

registerAgent();