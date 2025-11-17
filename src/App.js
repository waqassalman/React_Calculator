import React, { useEffect, useRef, useState } from "react";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [lastResult, setLastResult] = useState(null);
  const [justEvaluated, setJustEvaluated] = useState(false);

  const expressionRef = useRef(expression);
  const displayRef = useRef(display);
  const lastResultRef = useRef(lastResult);
  const justEvaluatedRef = useRef(justEvaluated);

  useEffect(() => { expressionRef.current = expression; }, [expression]);
  useEffect(() => { displayRef.current = display; }, [display]);
  useEffect(() => { lastResultRef.current = lastResult; }, [lastResult]);
  useEffect(() => { justEvaluatedRef.current = justEvaluated; }, [justEvaluated]);

  const isOperator = (c) => ["+", "-", "*", "/"].includes(c);

  const clearAll = () => {
    setExpression("");
    setDisplay("0");
    setLastResult(null);
    setJustEvaluated(false);
  };

  const handleNumber = (num) => {
    if (justEvaluatedRef.current) {
      setExpression(num);
      setDisplay(num);
      setJustEvaluated(false);
      return;
    }

    const last = expressionRef.current.split(/([+\/*-])/).pop();

    if (last === "0" && num === "0") return;

    if (last === "0" && num !== "0" && !last.includes(".")) {
      setExpression((prev) => prev.slice(0, -1) + num);
      setDisplay(num);
      return;
    }

    setExpression((prev) => prev + num);
    setDisplay(last === "" || isOperator(last) ? num : displayRef.current + num);
  };

  const handleDecimal = () => {
    if (justEvaluatedRef.current) {
      setExpression("0.");
      setDisplay("0.");
      setJustEvaluated(false);
      return;
    }

    const last = expressionRef.current.split(/([+\/*-])/).pop();

    if (last.includes(".")) return;

    if (isOperator(last)) {
      setExpression((prev) => prev + "0.");
      setDisplay("0.");
    } else {
      setExpression((prev) => prev + ".");
      setDisplay((prev) => prev + ".");
    }
  };

  // FCC TEST #13 FIX ✔
  const handleOperatorBtn = (op) => {
    const exp = expressionRef.current;
    const last = exp.slice(-1);
    const secondLast = exp.slice(-2, -1);

    if (justEvaluatedRef.current) {
      setExpression(String(lastResultRef.current) + op);
      setDisplay(op);
      setJustEvaluated(false);
      return;
    }

    if (exp === "" && op !== "-") return;

    if (exp === "" && op === "-") {
      setExpression("-");
      setDisplay("-");
      return;
    }

    if (isOperator(last)) {
      if (last === "-" && isOperator(secondLast)) {
        setExpression((prev) => prev.slice(0, -2) + op);
        setDisplay(op);
        return;
      }

      if (op === "-" && last !== "-") {
        setExpression((prev) => prev + "-");
        setDisplay("-");
        return;
      }

      setExpression((prev) => prev.slice(0, -1) + op);
      setDisplay(op);
      return;
    }

    setExpression((prev) => prev + op);
    setDisplay(op);
  };

  const calculate = () => {
    try {
      let exp = expressionRef.current;

      if (!exp) return;

      if (isOperator(exp.slice(-1))) {
        exp = exp.slice(0, -1);
      }

      const safeExp = exp.replace(/×/g, "*").replace(/÷/g, "/");
      const result = Function("return " + safeExp)();
      const formatted = parseFloat(result.toFixed(10)).toString();

      setDisplay(formatted);
      setExpression(formatted);
      setLastResult(formatted);
      setJustEvaluated(true);
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="card p-3 shadow-lg" style={{ width: "340px" }}>
        <div
          id="display"
          className="bg-black p-3 mb-3 rounded text-end"
          style={{ fontSize: "2rem", minHeight: "60px" }}
        >
          {display}
        </div>

        <div className="container-fluid">
          <div className="row g-2 mb-2">
            <div className="col-6">
              <button id="clear" className="btn btn-danger w-100" onClick={clearAll}>
                AC
              </button>
            </div>
            <div className="col-3">
              <button id="divide" className="btn btn-warning w-100" onClick={() => handleOperatorBtn("/")}>/</button>
            </div>
            <div className="col-3">
              <button id="multiply" className="btn btn-warning w-100" onClick={() => handleOperatorBtn("*")}>*</button>
            </div>
          </div>

          <div className="row g-2 mb-2">
            <div className="col-3"><button id="seven" className="btn btn-secondary w-100" onClick={() => handleNumber("7")}>7</button></div>
            <div className="col-3"><button id="eight" className="btn btn-secondary w-100" onClick={() => handleNumber("8")}>8</button></div>
            <div className="col-3"><button id="nine" className="btn btn-secondary w-100" onClick={() => handleNumber("9")}>9</button></div>
            <div className="col-3"><button id="subtract" className="btn btn-warning w-100" onClick={() => handleOperatorBtn("-")}>-</button></div>
          </div>

          <div className="row g-2 mb-2">
            <div className="col-3"><button id="four" className="btn btn-secondary w-100" onClick={() => handleNumber("4")}>4</button></div>
            <div className="col-3"><button id="five" className="btn btn-secondary w-100" onClick={() => handleNumber("5")}>5</button></div>
            <div className="col-3"><button id="six" className="btn btn-secondary w-100" onClick={() => handleNumber("6")}>6</button></div>
            <div className="col-3"><button id="add" className="btn btn-warning w-100" onClick={() => handleOperatorBtn("+")}>+</button></div>
          </div>

          <div className="row g-2 mb-2">
            <div className="col-3"><button id="one" className="btn btn-secondary w-100" onClick={() => handleNumber("1")}>1</button></div>
            <div className="col-3"><button id="two" className="btn btn-secondary w-100" onClick={() => handleNumber("2")}>2</button></div>
            <div className="col-3"><button id="three" className="btn btn-secondary w-100" onClick={() => handleNumber("3")}>3</button></div>
            <div className="col-3"><button id="equals" className="btn btn-success w-100" onClick={calculate}>=</button></div>
          </div>

          <div className="row g-2">
            <div className="col-6">
              <button id="zero" className="btn btn-secondary w-100 py-3" onClick={() => handleNumber("0")}>0</button>
            </div>
            <div className="col-6">
              <button id="decimal" className="btn btn-secondary w-100 py-3" onClick={handleDecimal}>.</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
