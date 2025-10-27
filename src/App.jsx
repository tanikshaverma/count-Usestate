
import React, { useState } from 'react'

const App = () => {

//   const [num, setNum] = useState(0)

//   function increaseNum(){
//      setNum(num+1)

//   }
// function decreaseNum() {
//       setNum(num-1);
//     }

//      function increse5Num() {
//        setNum(num+5);
//      }

//       function decrese5Num() {
//         setNum(num - 5);
//       }


const [num, setNum] = useState({username:'tanu', age:23})

const btnclicked =() =>{
  const newNum = {...num}
newNum.username = 'taniksha'
newNum.age = 22

setNum(newNum)
// console.log(newNum)
}

      return (
        <div>
          {/* <h1>{num}</h1>
          <button onClick={increaseNum}>increase</button>
          <button onClick={decreaseNum}>decrease</button>
          <button onClick={increse5Num}>increase by 5</button>
          <button onClick={decrese5Num}>decrease by 5</button> */}
          <h1>{num.username} {num.age}</h1>

<button onClick={btnclicked}> clicked</button>

        </div>
      );
}

export default App