class Payment {
    #amount;

    constructor(amount) {
        this.#amount = amount;
    }

    getAmount() {
        return this.#amount;
    }

    process() {
        console.log(`Memproses pembayaran sebesar Rp${this.#amount.toLocaleString()}`);
    }
}

class CreditCardPayment extends Payment {
    process() {
        console.log(`Memproses pembayaran kartu kredit sebesar Rp${this.getAmount().toLocaleString()}`);
    }
}

const ccPayment = new CreditCardPayment(500000);
ccPayment.process();
