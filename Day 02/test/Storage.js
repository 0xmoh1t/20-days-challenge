const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Storage Contract", function () {
  let Storage, storage, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    Storage = await ethers.getContractFactory("Storage");
    storage = await Storage.deploy(); // auto-deployed in ethers v6
  });

  it("Should set the deployer as the owner", async function () {
    expect(await storage.owner()).to.equal(owner.address);
  });

  it("Should start with num1 = 0", async function () {
    expect(await storage.num1()).to.equal(0);
  });

  it("Should allow owner to increment num1", async function () {
    await storage.increment();
    expect(await storage.num1()).to.equal(1);
  });

  it("Should allow owner to decrement num1", async function () {
    await storage.decrement();
    expect(await storage.num1()).to.equal(-1);
  });

  it("Should not allow non-owners to increment", async function () {
    await expect(storage.connect(addr1).increment())
      .to.be.revertedWith("You're not owner");
  });

  it("Should not allow non-owners to decrement", async function () {
    await expect(storage.connect(addr1).decrement())
      .to.be.revertedWith("You're not owner");
  });
});
