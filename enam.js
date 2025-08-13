class Account {
    #balance = 0; 

    constructor(initialBalance = 0) {
        if (initialBalance < 0) {
            throw new Error("Saldo awal tidak boleh negatif!");
        }
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) {
            console.log("Jumlah deposit harus lebih dari 0.");
            return;
        }
        this.#balance += amount;
        console.log(`Deposit: Rp${amount.toLocaleString()}. Saldo sekarang: Rp${this.#balance.toLocaleString()}`);
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log("Jumlah penarikan harus lebih dari 0.");
            return;
        }
        if (this.#balance - amount < 0) {
            console.log("Penarikan gagal. Saldo tidak cukup.");
            return;
        }
        this.#balance -= amount;
        console.log(`Tarik tunai: Rp${amount.toLocaleString()}. Saldo sekarang: Rp${this.#balance.toLocaleString()}`);
    }

    getBalance() {
        return this.#balance;
    }
}

class SavingsAccount extends Account {
    withdraw(amount) {
        const maxWithdraw = this.getBalance() * 0.5;
        if (amount > maxWithdraw) {
            console.log(`Penarikan ditolak. Maksimal penarikan adalah 50% dari saldo: Rp${maxWithdraw.toLocaleString()}`);
            return;
        }
        super.withdraw(amount);
    }
}


const tabungan = new SavingsAccount(2000000);

tabungan.deposit(600000);
tabungan.withdraw(700000); 
tabungan.withdraw(800000); 
console.log("Saldo akhir:", tabungan.getBalance().toLocaleString());
