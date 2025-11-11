
// ex. 1
const maxOfTwoNumber = (x, y) => {
    if (x>=y) {
        return x;
    }
    else {
        return y;
    }
}

console.log('exercise 1 Result:', maxOfTwoNumber(3, 9));

// excercise 2

const isAdult = (x) => {
    if (x>=18) {
        return 'Adult';
    }
    else {
        return 'Not Adult';
    }
}
console.log('Exercise 2 Result:', isAdult(21) );

// exercise 3
const isCharAVowel = (x) => {
    if (x==='a' || x==='e' || x=== 'o' || x=== 'u' || x=== 'i') {
        return(true)
    }
        else {return(false)}
}
console.log('Exercise 3 Result:', isCharAVowel('a'));
// exercise 4
const generateEmail = (x, y) => {
    return x+'@'+y;
}
console.log('Exercise 4 Result:', generateEmail("haidaralmulla","gmail.com"));

// exercise 5

const greetUser = (x, y) => {
    return 'Good' +y+"," +x;
}
console.log('Exercise 5 Result:', greetUser(" Sam", "morning"));

// exercise 6

const maxOfThree = (x, y ,z) => {
    if (x>=y && x>=z) {
        return x;
    }
    else if(y>=x && y>=z) {
        return y;
    }
    else {
        return z;
    }
}
console.log('Exercise 6 Result:',maxOfThree(5, 10, 8));

// exercise 7

const calculateTip = (x, y) => {
    return (x*y)/100;
}
console.log('Exercise 7 Result:', calculateTip(50, 20));

// exercise 8
const convertTemperature = (x, y) => {
    if (y==='f') {
        x= x*(9/5)+32;
        return x+" (celsius)";
    }
    else if (y==='c') {
        x=(x-32)*(5/9);
        return x+" (fehrenheit)";
    }
    else {return("invalid")}
    
}
console.log('Exercise 8 Result:', convertTemperature(32, 'f'))

// exercise 9
const basicCalculator = (x, y, z) => {
    if (z==='add') {
        return x+y;
    }
    else if (z==='subtract') {
        return x-y;
    }
    else if (z==='multiply') {
        return x*y;
    }
    else if (z==='divide') {
        return x/y;
    }
    
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, 'subtract'))