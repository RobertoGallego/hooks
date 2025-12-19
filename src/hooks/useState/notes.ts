import { useState } from "react"

const UseState = () => {
  // state - state function - initialState
  // podemos llamar mas de uno
  // immutable - no mutamos el estado directamente pero usamos la funcion setEstado para actualizarlo
  const [age, setAge] = useState(28)
  const [name, setName] = useState("Taylor")
  const [count, setCount] = useState(0)
  const [todos, setTodos] = useState(() => createTodos())

  // considerar un object
  const [position, setPosition] = useState({ x: 0, y: 0 })
  // tecnicamente es posible cambiar el contenido del object directamente esto se llama mutacion
  // position.x = 5; // No hagas esto!

  // por ejemplo

  //   import { useState } from 'react';

  // export default function MovingDot() {
  //   const [position, setPosition] = useState({
  //     x: 0,
  //     y: 0
  //   });
  //   return (
  //     <div
  //       onPointerMove={e => {
  //         position.x = e.clientX;
  //         position.y = e.clientY;
  //       }}
  //       style={{
  //         position: 'relative',
  //         width: '100vw',
  //         height: '100vh',
  //       }}>
  //       <div style={{
  //         position: 'absolute',
  //         backgroundColor: 'red',
  //         borderRadius: '50%',
  //         transform: `translate(${position.x}px, ${position.y}px)`,
  //         left: -10,
  //         top: -10,
  //         width: 20,
  //         height: 20,
  //       }} />
  //     </div>
  //   );
  // }

  // este codigo no funciona como se espera porque React no detecta los cambios en el object position y no vuelve a renderizar el componente. En su lugar, debemos usar la funcion setPosition para actualizar el estado de manera inmutable:

  //   onPointerMove={e => {
  //   setPosition({
  //     x: e.clientX,
  //     y: e.clientY
  //   });
  // }}

  function handleClick2() {
    console.log(count) // 0

    setCount(count + 1) // Request a re-render with 1
    console.log(count) // Still 0!

    setTimeout(() => {
      console.log(count) // Also 0!
    }, 5000)
    // esto es 0 porque React agrupa las actualizaciones de estado para optimizar el rendimiento, quiere decir, no actualiza el valor de count inmediatamente después de llamar a setCount. por que React espera a que todas las actualizaciones de estado se completen antes de volver a renderizar el componente.
  }

  function handleClick() {
    setName("Taylor")

    // updater function nextState es el valor nuevo del estado, si tu pasas una función, recibe el valor anterior

    // react lo pone en una cola y lo procesa
    setAge((a) => a + 1)
    //   <>
    //   <h1>{number}</h1>
    //   <button onClick={() => {
    //     setNumber(number + 1);
    //     setNumber(number + 1);
    //     setNumber(number + 1);
    //   }}>+3</button>
    // </>

    // updater function no es siempre necesario, pero es útil cuando el nuevo estado depende del estado anterior.

    // si tienes muchos setState que comparten logica comun puedes usar el hook useReducer
  }

  // Updating objects and arrays in state
  // 🚩 Don't mutate an object in state like this:
  // form.firstName = 'Taylor';

  // ✅ Replace state with a new object
  // setForm({
  //   ...form,
  //   firstName: 'Taylor'
  // });

//   return (
//     <div>
//       {age}
//       <h1>useState</h1>

//       <p>
//         este hook te deja agregar un estado variable a un componente funcional.
//       </p>

//       <p>tenemos que llamar useState() desde el top-level del componente.</p>

//       <p>array destructuring</p>

//       <pre>
//         <code>
//           {`// we have an array with a name and surname
// let arr = ["John", "Smith"]

// // destructuring assignment
// // sets firstName = arr[0]
// // and surname = arr[1]
// let [firstName, surname] = arr;

// alert(firstName); // John
// alert(surname); // Smith`}
//         </code>
//       </pre>
//     </div>
//   )
// }

export default UseState

// Copying objects with the spread syntax
// setPerson({
//   firstName: e.target.value, // New first name from the input
//   lastName: person.lastName,
//   email: person.email
// });

// pero mejor usar el spread operator
// setPerson({
//   ...person, // Copy the old fields
//   firstName: e.target.value // But override this one
// });

// You can also use the [ and ] braces inside your object definition to specify a property with a dynamic name.

// por ejemplo
//   function handleChange(e) {
//   setPerson({
//     ...person,
//     [e.target.name]: e.target.value
//   });
// }

// nested object

// setPerson({
//   ...person, // Copy other fields
//   artwork: { // but replace the artwork
//     ...person.artwork, // with the same one
//     city: 'New Delhi' // but in New Delhi!
//   }
// });

// Updating Arrays in State without mutation

// adding
//dont  adding	push, unshift
//do 	concat, [...arr] spread syntax (example)

// setArtists([
//   { id: nextId++, name: name },
//   ...artists // Put old items at the end or beginning
// ]);

//removing	pop, shift, splice	use = filter, slice (example)

// replacing	splice, arr[i] = ... assignment do map (example) 

// sorting sorting	reverse, do sort	copy the array first (example)


// para guardar una funcion con useState
// const [getValue, setGetValue] = useState(() => { 
//   return someExpensiveComputation();   
// });  

// esto asegura que la funcion someExpensiveComputation se llame solo una vez durante el renderizado inicial del componente, en lugar de en cada renderizado subsiguiente.   lazy initial state





    // createContext
    // createPortal
    // forwardRef
    // <Fragment>
    // lazy
    // memo
    // <Profiler>
    // <StrictMode>
    // act
    // Main APIs Pain Points