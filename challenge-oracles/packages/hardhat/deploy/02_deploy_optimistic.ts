import { artifacts, deployScript } from "../rocketh/deploy.js";
import { retry } from "../scripts/retry.js";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;

    // OptimisticOracle and Decider need each other's address. Deploy the oracle with the deployer as
    // temporary decider, then point it at the Decider. Unlike predicting the Decider address from the
    // account nonce, this is safe to re-run: contracts that are already deployed are reused.
    console.log("Deploying OptimisticOracle...");
    const optimisticOracle = await env.deploy("OptimisticOracle", {
      account: deployer,
      artifact: artifacts.OptimisticOracle,
      args: [deployer],
    });

    const decider = await env.deploy("Decider", {
      account: deployer,
      artifact: artifacts.Decider,
      args: [optimisticOracle.address],
    });

    const currentDecider = await retry(() => env.read(optimisticOracle, { functionName: "decider", args: [] }));
    if (currentDecider.toLowerCase() !== decider.address.toLowerCase()) {
      console.log("Setting Decider on OptimisticOracle...");
      await env.execute(optimisticOracle, {
        functionName: "setDecider",
        args: [decider.address],
        account: deployer,
      });
    }

    console.log("OptimisticOracle deployed to:", optimisticOracle.address);
    console.log("Decider deployed to:", decider.address);
  },
  { tags: ["OptimisticOracle"] },
);
