import { expect } from "chai";
import { ethers } from "hardhat";

describe("SecureVault – Authorization Replay Protection", function () {
  let vault, authManager;
  let owner, user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    const Auth = await ethers.getContractFactory("AuthorizationManager");
    authManager = await Auth.deploy();
    await authManager.waitForDeployment();

    const Vault = await ethers.getContractFactory("SecureVault");
    vault = await Vault.deploy();
    await vault.waitForDeployment();

    await vault.initialize(await authManager.getAddress());

    // fund vault
    await owner.sendTransaction({
      to: await vault.getAddress(),
      value: ethers.parseEther("5"),
    });
  });

  it("prevents reuse of the same authorization (replay attack)", async function () {
    const amount = ethers.parseEther("1");
    const nonce = 1;
    const chainId = (await ethers.provider.getNetwork()).chainId;

    const hash = ethers.solidityPackedKeccak256(
      ["address", "uint256", "address", "uint256", "uint256"],
      [await vault.getAddress(), chainId, user.address, amount, nonce]
    );

    const signature = await owner.signMessage(ethers.getBytes(hash));

    // first withdrawal should succeed
    await expect(
      vault.withdraw(user.address, amount, nonce, signature)
    ).to.changeEtherBalances(
      [vault, user],
      [amount * -1n, amount]
    );

    // replaying same authorization must fail
    await expect(
      vault.withdraw(user.address, amount, nonce, signature)
    ).to.be.reverted;
  });
});
