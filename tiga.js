class Product {
    constructor(name) {
        this.name = name;
    }

    display() {
        console.log(`Produk: ${this.name}`);
    }
}

class Clothing extends Product {
    constructor(name, size) {
        super(name); 
        this.size = size;
    }

   
    display() {
        console.log(`Produk: ${this.name}, Ukuran: ${this.size}`);
    }
}


const p1 = new Product("handphone");
p1.display(); 

const c1 = new Clothing("Kaos", "L");
c1.display(); 
