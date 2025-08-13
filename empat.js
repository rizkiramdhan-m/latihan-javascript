class Ticket {
    constructor(event, price) {
        this.event = event;
        this.price = price;
    }

    printTicket() {
        console.log(`Event: ${this.event}, Harga: Rp${this.price.toLocaleString()}`);
    }
}

class VIPTicket extends Ticket {
    constructor(event, price) {
        super(event, price);
    }

    printTicket() {
        if (this.price > 100000) {
            console.log(`Event: ${this.event}, Harga: Rp${this.price.toLocaleString()} (VIP)`);
        } else {
            console.log(`Event: ${this.event}, Harga: Rp${this.price.toLocaleString()} (Biasa)`);
        }
    }
}


const t1 = new Ticket("Konser Musik", 75000);
t1.printTicket(); 


const t2 = new VIPTicket("Konser Musik Premium", 150000);
t2.printTicket(); 


const t3 = new VIPTicket("Pentas Seni", 90000);
t3.printTicket(); 
