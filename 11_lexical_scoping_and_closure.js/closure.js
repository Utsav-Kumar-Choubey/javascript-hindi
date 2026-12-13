
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Deposited: ₹${amount}`);
    },

    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient balance!");
        return;
      }

      balance -= amount;
      console.log(`Withdrawn: ₹${amount}`);
    },

    checkBalance() {
      console.log(`Balance: ₹${balance}`);
    }
  };
}

const account = createBankAccount(1000);

account.deposit(500);
account.withdraw(200);
account.checkBalance();

// Output:
// Deposited: ₹500
// Withdrawn: ₹200
// Balance: ₹1300

console.log(account.balance); // undefined
