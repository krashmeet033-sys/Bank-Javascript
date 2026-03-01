// Banking System using Class and Object
// Simple and real life example

// Step 1: Create a BankAccount class
class BankAccount {

  // constructor runs when object is created
  constructor(name, accountNumber, balance) {
    this.name = name;
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  // Method to deposit money
  deposit(amount) {
    this.balance += amount;
    console.log(`${amount} deposited successfully.`);
    this.showBalance();
  }

  // Method to withdraw money
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("❌ Not enough balance!");
    } else {
      this.balance -= amount;
      console.log(`${amount} withdrawn successfully.`);
      this.showBalance();
    }
  }

  // Method to check balance
  showBalance() {
    console.log(`💰 Current balance: ${this.balance}`);
  }
}

// Step 2: Create objects (real bank users)

const user1 = new BankAccount("Sajan", 101, 5000);
const user2 = new BankAccount("Rahul", 102, 10000);

// Step 3: Perform bank operations
user1.deposit(2000);
user1.withdraw(1000);

user2.deposit(5000);
user2.withdraw(3000);
