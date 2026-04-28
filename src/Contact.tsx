import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { agregarA, agregarB, agregarC, reiniciar } from "./redux";
import type { RootState } from "./store";


function Contact() {
  const palabra = useSelector((state: RootState) => state.palabra.value);
  const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => { dispatch(agregarA());}}>AgregarA</button>
            <button onClick={() => { dispatch(agregarB());}}>AgregarB</button>
            <button onClick={() => { dispatch(agregarC());}}>AgregarC</button>
            <button onClick={() => { dispatch(reiniciar());}}>Reiniciar</button>
    </div>
  );
}

export default Contact;