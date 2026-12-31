import { parseEther } from "viem";
import { artifacts, deployScript } from "../rocketh/deploy.js";

// The wallet you use in the frontend: it receives 10 BAL on deploy. Leave "" to skip.
const FRONTEND_ADDRESS: string = "";

// Public RPCs balance requests over several nodes, and some lag a few seconds behind. Reading a contract
// right after deploying it can therefore fail, so try again before giving up.
async function retry<T>(action: () => Promise<T>, attempts = 10, delayMs = 3000): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await action();
    } catch (error) {
      if (attempt >= attempts) throw error;
      console.log(`RPC node not in sync yet, retrying (${attempt}/${attempts - 1})...`);
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
}

/**
 * Deploys "Balloons" and "DEX".
 *
 * On localhost, the deployer account is the one that comes with Hardhat, which is already funded.
 *
 * When deploying to live networks (e.g `yarn deploy --network sepolia`), the deployer account
 * should have sufficient balance to pay for the gas fees for contract creation.
 *
 * You can generate a random account with `yarn generate` which will fill DEPLOYER_PRIVATE_KEY_ENCRYPTED
 * in the .env file (used in hardhat.config.ts).
 * Run `yarn account` to check the deployer balance on every network.
 */
export default deployScript(
  async ({ deploy, execute, read, name, namedAccounts }) => {
    const { deployer } = namedAccounts;

    const balloons = await deploy("Balloons", {
      account: deployer,
      artifact: artifacts.Balloons,
      args: [],
    });

    const dex = await deploy("DEX", {
      account: deployer,
      artifact: artifacts.DEX,
      args: [balloons.address],
    });

    // Checkpoint 2: send 10 BAL to the wallet used in the frontend
    if (FRONTEND_ADDRESS) {
      await execute(balloons, {
        functionName: "transfer",
        args: [FRONTEND_ADDRESS as `0x${string}`, parseEther("10")],
        account: deployer,
      });
    }

    // Checkpoint 3: seed the pool 1:1. Testnet ETH is scarce, so use a small pool there.
    const isLocal = name === "default" || name === "localhost";
    const liquidity = parseEther(isLocal ? "5" : "0.005");
    const totalLiquidity = await retry(() => read(dex, { functionName: "totalLiquidity", args: [] }));
    if (totalLiquidity === 0n) {
      console.log(`Approving DEX (${dex.address}) to take Balloons from main account...`);
      await execute(balloons, { functionName: "approve", args: [dex.address, liquidity], account: deployer });
      console.log("INIT exchange...");
      await execute(dex, { functionName: "init", args: [liquidity], value: liquidity, account: deployer });
    }
  },
  // Tags are useful if you have multiple deploy files and only want to run one of them.
  // e.g. yarn deploy --tags DEX
  { tags: ["Balloons", "DEX"] },
);
