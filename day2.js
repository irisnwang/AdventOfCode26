import fs from 'node:fs';
const fileInput = fs.readFileSync('inputs/day2.txt', 'utf8').trim();

// roygbv => 123456
// r -> r = 6
// r -> o = 1
// r -> y = 2
// map roygbv to 123456
// 1 -> 1 = 6
// 1 -> 2 = 1

// Next - current

// 5 -> 6 = 1
// 5 -> 1 = 2 (-4 + 6)

const instructionToNumber = (instruction) => {
    return "roygbv".split("").findIndex((element) => element === instruction) + 1
}

const getSolution = (input) => {
    const instructions = input.split("");

    let position = 1;
    let distance = 0;

    for (const instruction of instructions) {
        const newPosition = instructionToNumber(instruction);

        const distanceTraveled = newPosition - position;

        if (distanceTraveled < 1) {
            distance = distance + distanceTraveled + 6;
        } else {
            distance = distance + distanceTraveled;
        }

        position = newPosition;
    }

    // console.log("Position: " + position)

    // console.log("Distance: " + distance)

    return distance
}

// console.log(getSolution("obbvb"))
// console.log(getSolution("roygbv"))
// console.log(getSolution("vbgyor"))
// console.log(getSolution("vvvvvv"))
// console.log(getSolution(fileInput))


// Part 2 
// sort by r v b y g o
// 1 6 5 4 3 2

const instructionToSortNumber = (instruction) => {   
    return "oygbvr".split("").findIndex((element) => element === instruction) + 1
}

const sortedInstructions = (instructionString) => {
    const instructions = instructionString.split("");

    instructions.sort((a, b) => {
        return instructionToSortNumber(b) - instructionToSortNumber(a);
    })
    return instructions.join("");
}

console.log(getSolution(sortedInstructions("rybryb")))
console.log(getSolution(sortedInstructions("vrvbvg")))
console.log(getSolution(sortedInstructions("groovyyoyo")))
console.log(getSolution(sortedInstructions("roygbvroygbvroygbv")))
console.log(getSolution(sortedInstructions(fileInput)))