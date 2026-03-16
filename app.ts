// // function identity(arg:number):number;
// // function identity(arg:string|number | object):string|number;

// // function identity(arg:unknown):unknown {
// // return arg;
// // }
// //  console.log(identity({firstname:"Sarvar",age:"15"}))

// interface Product {
//     readonly id:number;
//       title:string;
//       price:number;
//     }
    
//     class ShoppingCart<T extends Product> {
//     private items:T[]= [];
    
//       addItem(item:T) {
//     this.items.push(item);
//       }
    
//       calculateTotal() {
//     return this.items.reduce((total,item) =>total+item.price,0);
//       }
//     }


// const cart=new ShoppingCart<Product>();

// cart.addItem({
//   id:1,
//   title:"Phone",
//   price:500
// });

// cart.addItem({
//   id:2,
//   title:"Laptop",
//   price:1200
// });

// console.log(cart.calculateTotal());

// const ShoppingCart=new ShoppingCart <Xproduct>()

// ShoppingCart.addItem(product1)

// namespace MathOperations {
//     export function add(a:number,b:number):number {
//     return a+b;
//       }
//     }
    
//     const result=MathOperations.add(2,3);
 import {add}from"./math.js";
 const result=add(2,3);
 console.log(result);