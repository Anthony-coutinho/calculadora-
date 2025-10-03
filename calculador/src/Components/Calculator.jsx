import { useState } from "react";
import { evaluate } from "mathjs";


export function Calculator() {
    const [input, setInput] = useState("");

    const [result, setResult] = useState("");

    const buttonClassName = "justify-center intems-center";


    const hoverClassName = "hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]";


    const handleClick = (value) => {
        setInput(input + value);
    };

    const handleCalculate = () => {

        try {
            if (!input) return;
            setResult(evaluate(input).toString());
        } catch (error) {
            setResult("Error");
        }
    }
    //limpa a calculadora
    const handleClear = () => {
        setInput("");
        setResult("");
    }
    //limpa um numero
    const handleDelete = () => setInput((prev) => prev.slice(0, -1));

    return (



        <div className="grid shadow-md w-[360px] text-2xl font-bold">

            {/* leitor */}
            <div className="bg-[#CCD5AE] text-white min-h-[180px] grow flex flex-col justify-end items-end p-8 gap-4">
                <span className="flex w-fit justify-self-end text-xl">{input}</span>

                <div className="flex justify-between w-full items-center text-5xl">
                    <span>=</span>

                    <span className="flex h-fit">{result}</span>

                </div>
            </div>

            {/* botões */}
            <div className="bg-white grow h-[480px] grid grid-cols-4">

                {/* botão que limpa a todos os numeros */}
                <button className={`${buttonClassName} ${hoverClassName} text-sm bg-[FEFAE0]`}
                    onClick={handleClear}
                >
                    C
                </button>

                {/* botão que somão os numeros */}
                <button className={`${buttonClassName} ${hoverClassName} text-[#D4A373] bg-[FEFAE0]`}
                    onClick={() => handleClick("+")}
                >    
                    +
                </button>

                 {/* botão de subtração */}
                <button className={`${buttonClassName} ${hoverClassName} text-[#D4A373] bg-[FEFAE0]`}
                    onClick={() => handleClick("-")}
                >    
                    -
                </button>


                {/* bOTÃO DE MOLDE */}
                <button className={`${buttonClassName} bg-[#E9EDC9] text-[#D4A373]`}
                onClick={() => handleClick("/")}>

                /

                </button>


                 {/* botão 7 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("7")}
                >    
                    7
                </button>

                 {/* botão 8 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("8")}
                >    
                    8
                </button>

                 {/* botão 9 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("9")}
                >    
                    9
                </button>

                                {/* bOTÃO DE MOLDE */}
                <button className={`${buttonClassName} bg-[#E9EDC9]`}
                onClick={() => handleClick("*")}>

                *

                </button>



                 {/* botão 4 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("4")}
                >    
                    4
                </button>

                 {/* botão 5 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("5")}
                >    
                    5
                </button>

                 {/* botão 6 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("6")}
                >    
                    6
                </button>
                                {/* bOTÃO DE MOLDE */}
                <div className={`${buttonClassName} bg-[#E9EDC9]`}/>
            

                 {/* botão 1 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("1")}
                >    
                    1
                </button>

                 {/* botão 2 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("2")}
                >    
                    2
                </button>

                 {/* botão 3 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("3")}
                >    
                    3
                </button>

                                 {/* bOTÃO DE MOLDE */}
                <div className={`${buttonClassName} bg-[#E9EDC9]`} />


  {/* botão de ponto */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick(".")}
                >    
                    .
                </button>

                  {/* botão 0 */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={() => handleClick("0")}
                >    
                    0
                </button>

                  {/* botão DEL */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={handleDelete}
                >    
                    DEL
                </button>

                

                                  {/* botão de fazer soma */}
                <button className={`${buttonClassName} ${hoverClassName}`}
                    onClick={handleCalculate}
                >    
                    =
                </button>
               
            </div>

        </div>
    );
}