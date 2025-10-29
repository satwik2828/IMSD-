// Function to check if a number is prime
function checkPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

// Function to check if a number is an Armstrong number
function checkArmstrong(num) {
  const digits = num.toString().split('');
  const power = digits.length;
  const sum = digits.reduce((acc, digit) => acc + Math.pow(parseInt(digit), power), 0);
  return sum === num;
}

// Example usage
const number = 153;

console.log(`Is ${number} prime? → ${checkPrime(number)}`);
console.log(`Is ${number} an Armstrong number? → ${checkArmstrong(number)}`);