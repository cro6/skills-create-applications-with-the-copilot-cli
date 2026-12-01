const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { calculate } = require("../calculator");

describe("calculate", () => {
  describe("addition", () => {
    it("adds the example operands", () => {
      assert.equal(calculate("+", 2, 3), 5);
    });

    it("supports negative and fractional operands", () => {
      assert.equal(calculate("+", -2.5, 0.5), -2);
    });
  });

  describe("subtraction", () => {
    it("subtracts the example operands", () => {
      assert.equal(calculate("-", 10, 4), 6);
    });

    it("returns negative results", () => {
      assert.equal(calculate("-", 4, 10), -6);
    });
  });

  describe("multiplication", () => {
    it("multiplies the example operands", () => {
      assert.equal(calculate("*", 45, 2), 90);
    });

    it("supports zero and negative operands", () => {
      assert.equal(calculate("*", -3, 0), 0);
      assert.equal(calculate("*", -3, 2), -6);
    });
  });

  describe("division", () => {
    it("divides the example operands", () => {
      assert.equal(calculate("/", 20, 5), 4);
    });

    it("returns fractional results", () => {
      assert.equal(calculate("/", 7, 2), 3.5);
    });

    it("rejects division by zero", () => {
      assert.throws(() => calculate("/", 4, 0), /Cannot divide by zero/);
      assert.throws(() => calculate("/", 4, -0), /Cannot divide by zero/);
    });
  });

  it("rejects unsupported operations", () => {
    assert.throws(() => calculate("%", 5, 2), /Unsupported operation/);
    assert.throws(() => calculate("toString", 5, 2), /Unsupported operation/);
  });

  it("rejects non-finite operands", () => {
    for (const operand of [NaN, Infinity, -Infinity]) {
      assert.throws(() => calculate("+", operand, 1), /finite numbers/);
      assert.throws(() => calculate("+", 1, operand), /finite numbers/);
    }
  });
});
