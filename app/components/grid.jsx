import Square from "@/app/components/square";
export default function Grid({correctNumber, grid, newLevel}){
    return (<>
        {grid.map((row, rowIndex) => (
            <div key={rowIndex}>
                {row.map(({number, animation}, index) => (
                    <Square
                        key={index}
                        value={number}
                        className={animation}
                        onClick={() => newLevel(number === correctNumber)}
                    />
                ))}
            </div>
        ))}
    </>)
}