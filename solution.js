const fs = require('fs');

fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  const lines = data.split(/\r?\n/);
  let totalSafe = 0
  for (const line of lines) {
    if (!line.trim()) continue;

    const numbers = line.split(" ")

    if(isSafe(numbers)){
      totalSafe++
    }
  }

  console.log(totalSafe)
});

function isSafe(numbers) {
  const sign = Math.sign(numbers[0] - numbers[1]);

  for (let i = 0; i < numbers.length - 1; i++) {
    const diff = numbers[i] - numbers[i + 1];
    const absDiff = Math.abs(diff);

    if (absDiff < 1 || absDiff > 3 || Math.sign(diff) !== sign) {
      return false;
    }
  }

  return true;
}