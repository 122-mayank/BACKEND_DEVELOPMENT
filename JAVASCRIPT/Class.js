class BankAccount {

    constructor(accountholder , balance){
        this.accountholder = accountholder;
        this.balance = balance;
    }

    deposit(amount){
        this.balance += amount;
        console.log(amount + " deposited");
    }

    withdraw(amount){
        if(amount <= this.balance){
            this.balance -= amount;
            console.log(amount + " withdrawn");
        } else {
            console.log("Insufficient Balance ❌");
        }
    }

    checkBalance(){
        console.log("Account holder " + this.accountholder + 
                    " has ₹" + this.balance);
    }
}

const bA1 = new BankAccount("Mohit", 1000);
bA1.deposit(2000);
bA1.deposit(3000);
bA1.deposit(4000);
bA1.withdraw(1000);
bA1.checkBalance();

const bA2 = new BankAccount("Ashu", 3000);
bA2.deposit(3000);
bA2.deposit(4000);
bA2.deposit(1000);
bA2.withdraw(1000);
bA2.checkBalance();