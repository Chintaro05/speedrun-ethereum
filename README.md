# Speedrun Ethereum: Challenges 0–5

Bài làm các challenge từ 0 đến 5 trên [speedrunethereum.com](https://speedrunethereum.com/), xây dựng bằng Scaffold-ETH 2 (Hardhat + Next.js).

| # | Challenge | Mã nguồn chính | Nội dung |
|---|---|---|---|
| 0 | [Tokenization](challenge-tokenization) | [YourCollectible.sol](challenge-tokenization/packages/hardhat/contracts/YourCollectible.sol) | NFT ERC-721, metadata trên IPFS |
| 1 | [Crowdfunding](challenge-crowdfunding) | [CrowdFund.sol](challenge-crowdfunding/packages/hardhat/contracts/CrowdFund.sol) | Gọi vốn có thời hạn, tự hoàn tiền khi không đạt mục tiêu |
| 2 | [Token Vendor](challenge-token-vendor) | [Vendor.sol](challenge-token-vendor/packages/hardhat/contracts/Vendor.sol) | Mua và bán lại token ERC-20 với cơ chế `approve` |
| 3 | [Dice Game](challenge-dice-game) | [RiggedRoll.sol](challenge-dice-game/packages/hardhat/contracts/RiggedRoll.sol) | Khai thác số ngẫu nhiên on-chain đoán trước được |
| 4 | [Build a DEX](challenge-dex) | [DEX.sol](challenge-dex/packages/hardhat/contracts/DEX.sol) | AMM `x * y = k`, phí 0.3%, quản lý thanh khoản |
| 5 | [Oracles](challenge-oracles) | [contracts](challenge-oracles/packages/hardhat/contracts) | Whitelist, Staking và Optimistic Oracle |

## Chạy một challenge

Yêu cầu Node.js ≥ 22.13 và Yarn.

```sh
cd challenge-crowdfunding
yarn install
yarn test      # chạy bộ test của challenge

yarn chain     # terminal 1: blockchain local
yarn deploy    # terminal 2: deploy contract
yarn start     # terminal 3: http://localhost:3000
```
