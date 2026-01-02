// // 2.1. Hello World
// console.log("Hello World!")

// // 2.2. Code Structure
// // Code Wrting Structure
// console.log("Hello"); console.log("World!")


// // 2.3. Strict Mode
// // "use strict"
// // it make compalsary semi column when ending a line


// // 2.4. Variables
// let a = 11; // es6
// var b = 21; 
// const c = 31; // es6


// // 2.5. DataTypes
// // Number, String, Boolean, Null, Undefined


// // 2.6. Alert, Prompt, Confirm
// // it only works in a browser


// // 2.7 Type Conversion
// var bag = "33";
// console.log(typeof(bag));
// console.log(typeof(+bag));
// console.log(typeof(Number(bag)));

// var blue = true;
// console.log(typeof(true));
// console.log(typeof(toString(bag)));


// // 2.8. Basic Operator
// const num1 = 19;
// const num2 = 25;
// const sum = num1 + num2;
// console.log(sum);


// // 2.9 Comparison
// const num3 = 21;
// const num4 = 11;
// console.log(num3<num4);


// // 2.10. Conditional Branching
// if(1>3) {
//     console.log("True")
// }else{
//     console.log("False")
// }

// console.log((1>3) ? "Yes" : "No");


// // 2.11. Logical Operator
// if(1<2 || 4<2) {
//     console.log("Currect")
// }else{
//     console.log("Error")
// }

// if(1<2 && 4<2) {
//     console.log("Currect")
// }else{
//     console.log("Error")
// }


// // 2.12. Nullish coalescing Operator (??)
// let one = null;
// let two;
// let three = false;

// const word = one ?? two ?? three;
// console.log(word);


// // 2.13. Loops
// // for
// for(let i = 1 ; i <= 5 ; i++) {
//     console.log(i)
// }

// // while
// let i = 5;
// while(i>=0) {
//     console.log(i);
//     i--
// }

// // do while
// let apple = 0;
// do{
//     console.log(apple)
//     apple ++;
// }while(apple<5)

// // for of
// let arr = [2,5,3,6,9];
// for (let i of arr){
//     console.log(i)
// }

// // for in
// let obj = {
//     name:"Anver",
//     place:"Calicut",
//     status:"Bachelor"
// }
// for(let key in obj) {
//     console.log(obj[key])
// }


// // 2.14. Switch Statements
// switch(3){
//     case 1: console.log("Success");
//     break;
//     case 2: console.log("Fail")
//     break;
//     case 3: console.log("Pass");
//     break;
// }




// console.log("<---------------------------------------------------------------------------->")


// // debugging
// function hello(name) {
//     let phrase = `Hello ${name}`
//     debugger;
//     say(phrase);
// }
// hello()

// function say(ph) {
//     console.log(ph)
// }
// // there are some doubs



// // Math Funtion
// var number = -4.1;
// var number2 = 4.7;

// console.log(Math.trunc(number),"-", Math.trunc(number2))
// console.log(Math.floor(number),"-", Math.floor(number2))


// // Object References and Copying
// const objOne = {
//     item:"Innova",
//     category:"Cars",
//     price:2001,
//     features:{
//         AC:"Yes",
//         PowerWindow:"Yes",
//         Type:"Manual"
//     }
// }


// // Reference Copying
// let objOneRef = objOne;
// objOneRef.features.AC = "No";
// console.log(objOne.features.AC, objOneRef.features.AC)



// // Shallow Copying
// let objOneShallow = {...objOne};
// objOneShallow.price = 3001;
// objOneShallow.features.Type = "Automatic";
// console.log(objOneShallow, objOne);




// console.log("---------------------------------------------------------------------------");




// // Deep Copying
// let objOneDeep = JSON.parse(JSON.stringify(objOne));

// objOne.item = "Alto";
// objOne.features.AC = "Yes"
// console.log(objOneDeep, objOne);

// // Another Way for Deep Copying
// let objOneDeepTwo = structuredClone(objOne);
// objOneDeepTwo.company = "Maruti";
// console.log(objOne, objOneDeep, objOneDeepTwo);





// // Reference, Shallow and Deep Copying in Arrays
// let array = [2,4,6,[10,20]];
// let arrayRef = array;
// array[1] = 0;
// console.log(array, arrayRef);


// let arrayShallow = [...array];
// array[0] = 0;
// array[3][0] = 100;
// console.log(array, arrayShallow);


// let arrayDeep = JSON.parse(JSON.stringify(array));
// array[2] = 0;
// array[3][1] = 200;
// console.log(array, arrayDeep);




// console.log("-------------------------------------------------------------------------")



// for (let i = 1; i <= 5; i++) {
//     let spaces = "";
//     let stars = "";
//     for (let j = 1; j <= i; j++) {
//         spaces += " ";
//         stars += "*";
//     }
//     console.log(spaces+stars);
// }






// // object - check an object is it empty or not
// const objTwo = {};
// function isEmpty(data) {
//     for(let key in data) {
//         return false;
//     }
//     return true;
// }
// console.log(isEmpty(objTwo));





// // Garbage Collections
// function marry (man, women){
//     women.husband = man;
//     man.wife = women;

//     return {
//         father: man,
//         mother: women
//     }
// }

// let family = marry({
//     name:"JOhn"
// },{
//     name:"Ann"
// });

// // console.log(family)


// delete family.mother.husband;
// delete family.father;
// console.log(family)



// console.log("-------------------------------------------------------")



// let common = {
//     user:"Shamil",
//     greate(){
//         console.log(this.user)
//     }
// }
// common.greate();
// console.log(common);







// // // this keyword in object
// // let bank = {
// //     user:"Salman",
// //     role:'Admin',
// //     sayHi(){
// //         console.log(bank.user);
// //     }
// // }

// // let book = bank;
// // bank = null;
// // book.sayHi()



// let newArr = [2,4,6,7,8];

// let max = newArr.reduce((a,n) => n>a ? a=n : a);
// let min = newArr.reduce((a,n) => n<a ? a=n : a);




// function createRandom(){
//     let random = Math.floor(Math.random() * max);

//     if(newArr.includes(random)){
//         if(random <= min || random >= max) {
//         return createRandom();
//     }
//     }else{
//         return createRandom();
//     }
//     console.log(random)
// }
// createRandom()





// let admin = {user:'Jabbar', place:"Calicut"};
// let user = {user:"Jubair", place:'Palzhi'};

// function sayHello() {
//     console.log(this.user)
// }

// admin.pro = sayHello;
// user.pro = sayHello;
// user.pro();

// user["pro"]()




// // this keyword without object
// function hello() {
//     console.log(this)
// }
// hello();




// function board () {
//     return{
//         name:"Salim",ref:this
//     }
// }
// let users = board();
// console.log(users.ref.name);




// console.log("-----------------------------------------------------------------")





// let main = {
//     step : 0,
//     up(){
//         this.step++
//         return this;
//     },
//     down(){
//         this.step--;
//         return this;
//     },
//     showAns(){
//         console.log(this.step);
//         return this;
//     }
// }

// main.up();
// main.up();
// main.showAns();
// main.down();
// main.showAns()


// main.up().up().showAns().down().showAns();








// console.log(`-----------------------Set() and Map()-----------------------------`);


// let mapTest = new Map();
// mapTest.set("name","Shammas");
// console.log(mapTest);
// mapTest.set("age",33);
// console.log(mapTest);
// const bird = mapTest.get("age")
// console.log(bird);

// const birdOne = mapTest.has("age")
// console.log(birdOne);

// mapTest.delete("age");
// console.log(mapTest);

// const birdThree = mapTest.size;
// console.log(birdThree);

// const birdFour = mapTest.clear();
// console.log(mapTest);


// // we can use an object as key of Map()
// const value = {
//     age:"One",
//     year:1433
// }
// mapTest.set(value,"Shopping");
// console.log(mapTest, mapTest.get(value));

// // we can use NaN as a key in Map();
// mapTest.set(NaN, "Nothing");

// // we can chain Map.set();
// mapTest.set("error","One").set("handle","Two");
// console.log(mapTest);
// // because it map.set() can return the same Map();

// // we can iterate Map() using for of loop
// // Map.keys();
// // Map.values();
// // Map.entries();

// for(let key of mapTest.keys()) {
//     console.log(key)
// }

// for(let value of mapTest.values()) {
//     console.log(value)
// }

// for(let entries of mapTest.entries()) {
//     console.log(entries)
// }

// // we can set data to map() direct useing multy dimentional array
// const oneWay = new Map([["Tomato",23],["Cucumber",97]]);
// console.log(oneWay);


// // we can assign a map to a variable as an object;
// const newObjOne =  Object.fromEntries(mapTest);
// console.log(newObjOne);



// // set
// // set of values without keys
// const newSet = new Set();
// console.log(newSet);

// newSet.add("Hello").add(37).add("Shop");
// console.log(newSet);

// // it will delete and returns true or false
// const deletedSet = newSet.delete("Shop");
// console.log(deletedSet, newSet);


// // can add objects
// const objSetOne = {name:"Klaan"}
// const objSetTwo = {name:"Basheer"}

// newSet.add(objSetOne).add(objSetTwo);
// console.log(newSet);



// // task in set and map
// function unique(arr) {
//     return new Set(arr);
// }
// const arrSet = ["Hare","Keerthana","Hare","Jabir","Jabir"];
// console.log(unique(arrSet))


// // task
// function aclean(arr) {
//     const map = new Map();
//     for(let word of arr) {
//         const ordered = word.toLowerCase().split("").sort().join("");
//         map.set(ordered, word);
//     }
//     return map.values();
// }
// let arrMap = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];
// console.log(aclean(arrMap));






// // garbage collector - problem solving
// let john = { name: "John" };

// let arrayOne = [ john ];

// john = null; 
// console.log(arrayOne)




// // weakSet
// const visitedSet = new WeakSet();
// const objWeakSetOne = {name:"Binshad"};
// const objWeakSetTwo = {name:"Basheer"};
// const objWeakSetThree = {name:"Binshad"};
// visitedSet.add(objWeakSetOne).add(objWeakSetTwo).add(objWeakSetThree);

// console.log(visitedSet.has(objWeakSetOne));




// console.log(`
    
    
//     ----------------------- Task of weakSet() --------------------------
    
    
//     `)



// // task of weakSet()
// let messages = [
//   {text: "Hello", from: "John"},
//   {text: "How goes?", from: "John"},
//   {text: "See you soon", from: "Alice"}
// ];

// const readMessage = new WeakSet();
// readMessage.add(messages[1]).add(messages[2]);

// console.log(readMessage.has(messages[2]), readMessage.has(messages[0]));

// // it will remove the data from object. and it will remove data from weakSet() too.
// messages.pop();
// console.log(messages)

// console.log(readMessage.has(messages[2]), readMessage.has(messages[0]));







// // task for object methods
// function sumSalaries(salaries) {
//     return (Object.values(salaries)).reduce((acc, curr) => {
//         return acc + curr;
//     })
// }

// let salaries = {
//   "John": 100,
//   "Pete": 300,
//   "Mary": 250
// };

// console.log( sumSalaries(salaries) );




// const objTest = {
//     name:"Raheem",
//     age:79
// };
// const objTested = {
//     name:"Faheem",
//     age:97
// }
// objTest.family = objTested;
// objTested.friend = objTested;
// console.log(objTested, objTest);












// // Object Oriented Programming
// class MyClass{
//     // constructor function
//     constructor(item, count, price){
//         this.item = item;
//         this.count = count;
//         this.price = price;
//     }

//     //
//     productFeature(){
//         console.log(`It is a Fruit. It's Price is ${this.price}. There is ${this.count} Stocks Available.`)
//     }

// }

// const productOne = new MyClass("Banana", 100, 47);
// const productTwo = new MyClass("Apple", 50, 37);
// const productThree = new MyClass("Orange", 70, 35);

// console.log(productOne, productTwo, productThree);
// productTwo.productFeature()






// console.log(`
    
    
//     -----------------------------set and get-----------------------------
    
//     `);


// class MyClassTwo {
//     constructor(item, count, price){
//         this.item = item;
//         this.count = count;
//         this.price = price;
//     }

//     get item(){
//         this._item = this.item;
//     }

//     set item(value) {
//         if(value.length < 5) {
//             console.log("Item's name is too small.'");
//             return;
//         }
//         this._item = value;
//     }
// }

// const newItem = new MyClassTwo("and",43,890);
// console.log(newItem)






// class Button {
//   constructor(value) {
//     this.value = value;
//   }

//   click() {
//     console.log(this.value);
//   }
// }

// let button = new Button("hello");


// setTimeout(button.click, 1000); // undefined
// // it is why?
// // when we pass a callback in object method, it will lost the "this"





// function Clock({ template }) {
  
//     let timer;
  
//     function render() {
//       let date = new Date();
  
//       let hours = date.getHours();
//       if (hours < 10) hours = '0' + hours;
  
//       let mins = date.getMinutes();
//       if (mins < 10) mins = '0' + mins;
  
//       let secs = date.getSeconds();
//       if (secs < 10) secs = '0' + secs;
  
//       let output = template
//         .replace('h', hours)
//         .replace('m', mins)
//         .replace('s', secs);
  
//       console.log(output);
//     }
  
//     this.stop = function() {
//       clearInterval(timer);
//     };
  
//     this.start = function() {
//       render();
//       timer = setInterval(render, 1000);
//     };
  
//   }
  
//   let clock = new Clock({template: 'h:m:s'});
//   clock.start();









//   // Inheritense
//   class ClassOne{
//     constructor(institute, field, rating){
//         this.institute = institute,
//         this.field = field,
//         this.rating = rating
//     }

//     promotion(){
//         console.log(`${this.institute} is Most Famous ${this.field} Institute in Kerala. It has Gotten ${this.rating} Star Rating.`)
//     }
//   }


//   class School extends ClassOne{

//     ads(){
//         console.log(`${this.institute} is Most Famous ${this.field} School With ${this.rating} Star Rating.`)
//     }
//   }

//   let institute1 = new School("LevelX", "Coding", 5);
//   institute1.promotion();
//   let school1 = new School("Vadhi Huda", "Private", 4);
//   school1.ads();






//   // extend a function to a class

//   function holiday() {
//     return class Test{
//         constructor(name, age){
//             this.name = name,
//             this.age = age
//         }
//         oneWay(){
//             console.log(this.name, this.age)
//         }
//     }
//   }

//   class ClassExFn extends holiday(){
    
//     oneDay() {
//         console.log("It is the Test For ");
//     }
//   }
//   const testFn = new ClassExFn("Salim", 23);

//   testFn.oneWay();










// console.log(`
    
//     -------------------------Four Pillers of OOPS------------------------------
//             Encapsulation, Abstraction, Inheritence, Polimorphism
    
//     `)



//     // giving # before a variable is Encapsulation to make it private
// class Popular {
//     #balance = 0;

//     addBal(amount){
//         this.#balance+=amount
//     }

//     showBal(){
//         console.log(this.#balance);
//     }
// }
// personOne = new Popular();
// personTwo = new Popular();
// personOne.addBal(201);
// personOne.addBal(301);

// personOne.showBal();
// personTwo.showBal();








// Practice Encapsulation
class SmartWallet{
    #balance = 0;

    constructor(initialBal){
        initialBal >= 0 ? this.#balance = initialBal:this.#balance = 0;
    }

    addMoney(amount){
        if(amount > 0) {
            this.#balance += amount;
            console.log(`Success: Added ${amount} to Balance. Total Balance is ${this.#balance}.`)
        }else{
            console.log("Error: Please Enter a Positive Value")
        }
    }

    get showBalance(){
        console.log(this.#balance)
    }
}

const suhail = new SmartWallet();
suhail.addMoney(4);
suhail.addMoney(4);
suhail.showBalance;









// Practice Abstract
class Microwave{

    #on = false;
    start(){
        this.#on = true;
        console.log("Started Microwave");
        this.#rotatePlate();
        this.#generateWaves();
        this.#activateCoolingFan();
    }

    stop(){
        this.#on = false;
        console.log("Stopped Microwave");
        this.#rotatePlate();
        this.#generateWaves();
        this.#activateCoolingFan();
    }

    setTimer(){
        if(this.#on == true) {
            console.log("Timer is Ready")
        }else{
            console.log("Please Turn on MicroWave")
        }
    }

    #rotatePlate(){
        this.#on == true ? console.log("Started Rotating Plate...") : console.log("Stopped Rotating Plate...");
    }
    #generateWaves(){
        this.#on == true ? console.log("Generating Waves") : console.log("Stopping Waves");
    }
    #activateCoolingFan(){
        this.#on == true ? console.log("Activated Cooling Fan") : console.log("Stopped Cooling Fan");
    }
}

const dayOne = new Microwave();
dayOne.start()
dayOne.setTimer();
dayOne.stop();










// Practice Inheritance
class ElectronicDevice{
    constructor(brand) {
        this.brand = brand;
    }
    onButton(){
        console.log(`Turned On ${this.brand}`)
    }
}

class Laptop extends ElectronicDevice{
    openWhatsapp(){
        console.log(`Opened Whatsapp on You ${this.brand} Laptop.`)
    }
}

class WashingMachine extends ElectronicDevice{
    spinMachine(){
        console.log(`Started to Spin Your ${this.brand} Washing Machine.`)
    }
}

const myLap = new Laptop("Dell");
const myWash = new WashingMachine("LG");
myLap.onButton();
myLap.openWhatsapp();

myWash.onButton();
myWash.spinMachine();










// Practice Plomorphism
class AnimallSounds{
    constructor(animal){
        this.animal = animal;
    }
    sound(){
        if(this.animal == "dog"){
            console.log("The Dog Barks.")
        }else if(this.animal == "cow"){
            console.log("The Cow Mooes.")
        }else if(this.animal == "cat") {
            console.log("The Cat Meows")
        }else{
            console.log("The Animal is not Available.")
        }
    }
}

const myDog = new AnimallSounds("dog");
const myCow = new AnimallSounds("cow");
const myCat = new AnimallSounds("cat");
myDog.sound()
myCow.sound()
myCat.sound()