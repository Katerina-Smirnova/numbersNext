import './square.css'
export default function Square({value, className, onClick}) {
    return (
        <button className={className} onClick={onClick}>{value}</button>
    )
}