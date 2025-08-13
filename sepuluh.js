class ParkingSpot {
    #isOccupied = false;

    occupy() {
        this.#isOccupied = true;
        console.log("Spot occupied");
    }

    vacate() {
        this.#isOccupied = false;
        console.log("Spot vacated");
    }
}

class ElectricParkingSpot extends ParkingSpot {
    occupy(isElectric) {
        if (!isElectric) {
            console.log("Only electric cars allowed");
            return;
        }
        super.occupy();
    }
}

// Contoh penggunaan
const eSpot = new ElectricParkingSpot();
eSpot.occupy(false);
eSpot.occupy(true);
