let navn = "Monica";
let etternavn = "Helle";
let etternavn2 = `Helle`;
let etternavn3 = `${navn} Helle`;
let alder = 35;
let alder2 = "35";

console.log(navn, etternavn);
console.log(navn + etternavn);

console.log(`Mitt navn er ${navn} ${etternavn}`);

console.log(typeof(navn));
console.log(typeof(alder));
let nyAlder = parseInt(alder2)
console.log(typeof(alder2));

let totalsum = 0;
console.log(totalsum);
totalsum = 15
console.log(totalsum);

let email = ``;
email = `test@ko.mo`
console.log(email);





let handleliste = [];
handleliste.push("melk");
handleliste.push("brød");
handleliste.push("smør");
console.log(handleliste);
handleliste.pop();
console.log(handleliste);

handleliste[1] = "pære";
console.log(handleliste);


// handleliste.forEach(element => {
//     console.log(element, "HANDLELISTE");
// });


// IF ELSE STATMENTS

let isFurkan = false;

if(isFurkan === true) {
    console.log("Furkan er i klasseromet");
} else {
    console.log("Furkan er på utviklingssamtale");
}

let size = "M";

if(size = "S") {
    console.log("Show tshirt in size S");
} else if (size = "M") {
    console.log("Show thisrts in size M");
} else if (size = "L") {
    console.log("Show thisrts in size L");
} else if (size = "XL") {
    console.log("Show thisrts in size XL");
}


// Oppgave 1 start
for (let index = 1; index <= 100; index++) {
    // console.log(index);
    if (index % 3 === 0 && index % 5 === 0) {
        console.log("FizzBuzz");
    } else if(index % 3 === 0) {
        console.log("Fizz")
    } else if(index % 5 === 0){
        console.log("Buzz");
    // } else if(index % 3 === 0) {
        // console.log("FizzBuzz");
    } else {
        console.log(index);
    }
}
// Oppgave 1 slutt


// Odd eller Even start
for (let index = 1; index <= 50; index++) {
    if (index % 2 !== 0) {
        console.log("Odd")
    } else {
        console.log("Even");
    }
}
// Odd eller Even slutt


// Multiplikasjonstabell start
for (let index = 1; index <= 10; index++) {
    let sum = index * 7;
    console.log(`${index} * 7 = ${sum}`);
}
// Multiplikasjonstabell slutt


// Positive, Negative eller Null start
let tall = [ 4, -2, -8, 0, 11]
console.log(tall);

for (let index = 0; index < tall.length; index++) {
    // console.log(tall[index])
    if (tall[index] > 0) {
        console.log("Positive");
    } else if (tall[index] < 0){
        console.log("Negative");
    } else if (tall[index] == 0) {
        console.log("Zero");
    }
    // console.log(tall.length);
}
// Positive, Negative eller Null slutt


// Skuddår? start
for (let index = 2000; index <= 2030; index++) {
    if (index % 4 === 0 && (index % 100 !== 0 || index % 400 === 0)) {
        console.log("Skuddår");
    } else  {console.log("Ikke skuddår");}
}
// Skuddår? slutt
