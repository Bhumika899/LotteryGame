
import TicketNum from "./TicketNum";
import "./Ticket.css";
export default function Ticket({ ticket }) {

    return (<div className="ticket">
        <p className="heading">Ticket</p>
        {/* <TicketNum num={ticket[0]} />
        <TicketNum num={ticket[1]} /> */}

        {ticket.map((num, idx) => {
            return <TicketNum num={num} key={idx} />
        })}

    </div>)
}