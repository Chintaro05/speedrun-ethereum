import { artifacts, deployScript } from "../rocketh/deploy.js";

// The wallet you use in the frontend (it becomes the owner, so it can call withdraw()).
// Leave "" to keep the deployer as the owner.
const FRONTEND_ADDRESS: string = "";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;
    const diceGame = env.get("DiceGame");

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGame.address],
    });

    const currentOwner = await env.read(riggedRoll, { functionName: "owner", args: [] });
    if (FRONTEND_ADDRESS && currentOwner.toLowerCase() !== FRONTEND_ADDRESS.toLowerCase()) {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: [FRONTEND_ADDRESS as `0x${string}`],
        account: deployer,
      });
    }
  },
  { tags: ["RiggedRoll"] },
);
