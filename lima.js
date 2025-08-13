class Animal {
    #energy = 0;

    constructor() {
        this.#energy = 0;
    }

    eat(amount) {
        this.#energy = Math.min(100, this.#energy + amount);
        console.log(`Energi sekarang: ${this.#energy}`);
    }

    sleep(time) {
       
        let addedEnergy = time * 10;
        this.#energy = Math.min(100, this.#energy + addedEnergy);
        console.log(`Energi setelah tidur: ${this.#energy}`);
    }

    getEnergy() {
        return this.#energy;
    }
}

class Dog extends Animal {
    eat(amount) {

        let boostedAmount = amount * 1.5;
        super.eat(boostedAmount);
    }
}


const myDog = new Dog();

console.log("Energi awal:", myDog.getEnergy());

myDog.eat(20);  
myDog.sleep(3); 

console.log("Energi akhir:", myDog.getEnergy());
