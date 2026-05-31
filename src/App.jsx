
import Lottery from "./assets/lottery";
import { sum } from "./assets/helper";


function App() {
  let winningCond = (ticket) => {
    return ticket.every((num) => num === ticket[0]);
  }
  return (
    <>
      <Lottery n={4} winningCond={winningCond} />

    </>
  );
}

export default App;