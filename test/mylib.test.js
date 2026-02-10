import { expect } from "chai";
import { add, sub, mul, div } from "../src/mylib.js";

describe("mylib testit", function () {
  before(function () {
    // ajetaan kerran ennen kaikkia testejä
  });

  after(function () {
    // ajetaan kerran kaikkien testien jälkeen
  });

  it("add toimii", function () {
    expect(add(2, 3)).to.equal(5);
  });

  it("sub toimii", function () {
    expect(sub(5, 3)).to.equal(2);
  });

  it("mul toimii", function () {
    expect(mul(2, 4)).to.equal(8);
  });

  it("div toimii", function () {
    expect(div(10, 2)).to.equal(5);
  });

  it("div heittää virheen nollalla (ZeroDivision)", function () {
    expect(() => div(5, 0)).to.throw("ZeroDivision");
  });
});