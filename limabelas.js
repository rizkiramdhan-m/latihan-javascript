class Account {
    #balance = 0;

    constructor(initialBalance = 0) {
        this.#balance = initialBalance;
    }

    showBalance() {
        console.log(`Saldo anda adalah: Rp${this.#balance.toLocaleString()}`);
    }

    getBalance() {
        return this.#balance;
    }
}

class PremiumAccount extends Account {
    showBalance() {
        console.log(`Saldo anda adalah: Rp${this.getBalance().toLocaleString()} (Akun Premium)`);
    }
}

// Contoh penggunaan
const premium = new PremiumAccount(1000000);
premium.showBalance();
