class HotelRoom {
    #isBooked = false; 

    bookRoom() {
        this.#isBooked = true;
        console.log("Kamar berhasil dibooking.");
    }

    checkStatus() {
        if (this.#isBooked) {
            console.log("Status: Kamar sudah dibooking.");
        } else {
            console.log("Status: Kamar tersedia.");
        }
    }
}


const room1 = new HotelRoom();

room1.checkStatus(); 
room1.bookRoom();   
room1.checkStatus(); 
