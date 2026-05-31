import { useState } from "react";
import "./lottery.css";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";

export default function Lottery({ n = 3, winningCond }) {
    let [ticket, setTicket] = useState(genTicket(3));
    let isWinning = winningCond(ticket);
    let buyTicket = () => {
        setTicket(genTicket(n));
    }

    return (<div>
        <h1>Lottery Game</h1>
        <Ticket ticket={ticket} />

        <button onClick={buyTicket}>But new ticket</button>
        <h3>{isWinning && "Congratulations you won"}</h3>
    </div>)

}