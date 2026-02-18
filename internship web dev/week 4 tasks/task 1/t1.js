

let price = 100;
let category = prompt("Enter category (electronics, clothes, food):");
 
const ecom  = (price, category) => {
    let discount = 0;
    if(category === "electronics"){
        discount = 10 / 100 * price;
   
    }else if(category === "food"){
        discount = 5 / 100 * price;
    }else if(category === "clothes"){
        discount = 20 / 100 * price;
    }else{
        console.log("choose right category");
    }
    return price - discount;
}
console.log("final price = " , ecom(price , category));