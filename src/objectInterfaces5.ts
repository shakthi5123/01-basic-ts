
interface Person {
   name: string;
   age: number;
   email?: string
   readonly id: number
}

let Nperson: Person = {
   name: "shakthi",
   age: 21,
   email: "shakthi123@gmail.com",
   id: 1
}


interface Product {
   name: string;
   price: number;
   getDiscount(percent: number): number
}

let laptop: Product = {
   name: "MacBook Pro",
   price: 2000,
   getDiscount(percentage: number): number {
      return this.price * (percentage / 100);
   }
}