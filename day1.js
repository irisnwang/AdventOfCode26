// Day 1 - ID 3 most common items in the list

// Read inputs
import fs from 'node:fs';
const input = fs.readFileSync('inputs/day1.txt', 'utf8');

const inputs = input.trim().split('\n')

const counts = new Map();

for (const number of inputs) {
    const current = counts.get(number) ?? 0;
    
    counts.set(number, current + 1);
}

const sort = (dir) => {
    return ([__numberA, countA], [__numberB, countB]) => {
        if (dir === 'partA') {
            return countB - countA
        }

        if(dir === 'partB') {
            return countA - countB
        }
    }
}

const sortedCountsArray = Array.from(counts).sort(sort('partB'))

const answer = sortedCountsArray[0][0] * sortedCountsArray[1][0] * sortedCountsArray[2][0];

console.log(answer);