import React, { use, useState } from "react";



function Counter() {
const [ contador, setCount] = useState(0)

//função que é chamada para incrementar o contador
const incrementar = () => {

    // incrementar mais 1

    setCount(contador+1)
}


    return (

        <div>
            <h1>contagem: {contador}</h1>

            <button onClick={incrementar}>clique em mim</button>
        </div>
    );
} 

export default Counter;