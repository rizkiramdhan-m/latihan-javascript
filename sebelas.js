class User {
    #password;

    constructor(password) {
        this.#password = password;
    }

    checkPassword(input) {
        if (input === this.#password) {
            console.log("Benar");
        } else {
            console.log("Salah");
        }
    }
}

// Contoh penggunaan
const user = new User("12345");
user.checkPassword("12345");
user.checkPassword("abc");
