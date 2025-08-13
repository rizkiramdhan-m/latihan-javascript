class Vehicle2 {
    move() {
        console.log("Kendaraan bergerak");
    }
}

class Car2 extends Vehicle2 {
    move() {
        console.log("Mobil berjalan di jalan raya");
    }
}

class Boat extends Vehicle2 {
    move() {
        console.log("Perahu berlayar di laut");
    }
}

// Contoh penggunaan
new Car2().move();
new Boat().move();
