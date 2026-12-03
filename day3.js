import fs from 'node:fs';
const fileInput = fs.readFileSync('inputs/day3.txt', 'utf8').trim();

const treeGrid = fileInput.split("\n").map((str) => str.split(""))

// tree[vertical (v)][horizontal (h)]

// My method - slightly less bad than brute force. 
// For every row with greater than 2 trees, take every pair, and see if there is a square.
// 1. Get starting pairs
// 2. Is it a square

// 1a Given a row, find all pairs of trees

const getPairsInRow = (row, vIndex) => {
    const indices = [];
    const pairs = [];
    for (let i = 0; i < row.length; i++) {
        if (row[i] !== "#") {
            continue;
        }

        for (const index of indices) {
            pairs.push([[vIndex, index], [vIndex, i]])
        }

        indices.push(i);
    }

    return pairs;
}

// 0,0 and 0,2
// 0,0 and 0,4
// 0,2 and 0,4

const getStartingPairs = () => {
    const pairs = [];
    for (let vIndex = 0; vIndex < treeGrid.length; vIndex++) {
        const rowPairs = getPairsInRow(treeGrid[vIndex], vIndex);

        pairs.push(...rowPairs)
    }

    return pairs;
}

console.log(getStartingPairs());

// 0, 0 and 0, 2

// 2, 0 and 2, 2

// length = 2
// 2, 0
const pairIsSquare = ([[av, ah], [bv, bh]]) => {
    const sideLength = bh - ah;
    
    const leftBottom = treeGrid[av + sideLength]?.[ah];
    const rightBottom = treeGrid[bv + sideLength]?.[bh];

    return leftBottom === "#" && rightBottom === "#";

}

let squares = 0;

for (const pair of getStartingPairs()) {
    if (pairIsSquare(pair)) {
        squares++
    }
}

console.log(squares)