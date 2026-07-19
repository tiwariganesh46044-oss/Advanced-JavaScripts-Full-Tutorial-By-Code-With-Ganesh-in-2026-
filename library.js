export let name = "Ganesh Tiwari";

export function hello() {
    console.log("Hello Ganesh");
}


export let test = (name, age) => {
    return "Name : " + name + " Age : " + age;
}


export class User {
    hello() {
        console.log("Hello World");
    }
}