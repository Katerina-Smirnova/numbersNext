"use client"

import {useReducer} from "react";
import Grid from './grid'
import {generatorLevel} from "./generatorLevel.js";

const firstGeneration = generatorLevel(1)

const initialLevel ={
    numberLevel: 1,
    correctNumber: firstGeneration.number,
    grid: firstGeneration.grid,
}

export default function Game() {
    const [level, dispatch] = useReducer(levelReducer,initialLevel)
    return (
        <>
            <p>Найдите указанное число: {level.correctNumber}</p>
            <Grid {...level} newLevel={(isNext) => dispatch({ type: isNext ? "NEXT_LEVEL" : "RESTART_LEVEL"})}/>
        </>
    )
}

function levelReducer(state, action) {
    switch (action.type) {
        case "NEXT_LEVEL": {
            const nextLevel = state.numberLevel === 9 ? 1 : state.numberLevel + 1;
            const generated = generatorLevel(nextLevel);
            return {
                numberLevel: nextLevel,
                correctNumber: generated.number,
                grid: generated.grid,
            };
        }
        case "RESTART_LEVEL": {
            const generated = generatorLevel(state.numberLevel);
            return {
                ...state,
                correctNumber: generated.number,
                grid: generated.grid,
            };
        }

        default:
            return state;
    }
}