import { ethers, network } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log(`Deploying to ${network.name} with account: ${deployer.address}`);

  const DaokraftCheckIn = await ethers.getContractFactory("DaokraftCheckIn");
  const checkIn = await DaokraftCheckIn.deploy();
  await checkIn.waitForDeployment();

  const address = await checkIn.getAddress();
  console.log(`DaokraftCheckIn deployed to: ${address}`);
  console.log(`Verify: npx hardhat verify --network ${network.name} ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
