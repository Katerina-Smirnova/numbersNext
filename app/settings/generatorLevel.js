import {levelsSettings} from './levelSettings.js'

export const generatorLevel = (levelNumber) => {
    const animation = levelsSettings.getAnimations(levelNumber);
    const size = levelsSettings.increaseOffset + Math.floor((levelNumber - 1) / levelsSettings.increaseOffset)

    let {min, max} = levelsSettings.getRange(levelNumber)

    const number = Math.floor(Math.random() * (max - min)) + min
    const grid = []

    const targetRow = Math.floor(Math.random() * size)
    const targetColumns = Math.floor(Math.random() * size)


    const usedNumbers = new Set();

    for (let i = 0; i < size; i++) {
        let row = []
        for (let j = 0; j < size; j++) {
            let num;
            if (i === targetRow && j === targetColumns) {
                num = number
            } else {
                do {
                    num = Math.floor(Math.random() * (max - min)) + min;
                } while (usedNumbers.has(num) || num === number);
            }
            usedNumbers.add(num);
            row.push({
                number: num,
                animation: animation[Math.floor(Math.random() * animation.length)]
            })
        }
        grid.push(row)
    }

    return {
        number: number,
        grid: grid,
    }
}