class Airplane {
    #altitude = 0;

    ascend(meters) {
        this.#altitude = Math.min(12000, this.#altitude + meters);
    }

    descend(meters) {
        this.#altitude = Math.max(0, this.#altitude - meters);
    }

    getAltitude() {
        return this.#altitude;
    }
}

class Jet extends Airplane {
    ascend(meters) {
        super.ascend(meters * 2);
    }
}

// Contoh penggunaan
const jet = new Jet();
jet.ascend(3000);
console.log("Ketinggian:", jet.getAltitude());
