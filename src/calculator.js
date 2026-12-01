#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (first, second) => first + second,
  "-": (first, second) => first - second,
  "*": (first, second) => first * second,
  "/": (first, second) => {
    if (second === 0) {
      throw new Error("Cannot divide by zero.");
    }

    return first / second;
  },
};

function calculate(symbol, first, second) {
  if (!Object.hasOwn(operations, symbol)) {
    throw new Error(`Unsupported operation "${symbol}". Use +, -, *, or /.`);
  }

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new Error("Both operands must be finite numbers.");
  }

  const result = operations[symbol](first, second);
  return Object.is(result, -0) ? 0 : result;
}

function main(args) {
  if (args.length !== 3) {
    throw new Error(
      'Usage: node src/calculator.js <+|-|*|/> <number> <number> (quote "*" when using a shell)',
    );
  }

  const [symbol, firstInput, secondInput] = args;
  const first = Number(firstInput);
  const second = Number(secondInput);
  if (
    firstInput.trim() === "" ||
    secondInput.trim() === "" ||
    !Number.isFinite(first) ||
    !Number.isFinite(second)
  ) {
    throw new Error("Both operands must be finite numbers.");
  }

  console.log(calculate(symbol, first, second));
}

module.exports = { calculate };

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
