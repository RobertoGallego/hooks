Hooks

useState

```tsx
const [state, setState] = useState(initialState)
```

siempre crea nuevos valores inmutables

```tsx
setItems([...items, newItem])
```

nuevo estado depende del anterior (updates function)

```tsx
setNumber((n) => n + 1)
```

El estado se actualiza después de que el componente termina de ejecutarse.

---

useRef

te permite referenciar un valor que no es necesario para el renderizado.

las refs son mutables y su cambio no causa re-renderizado

```tsx
const ref = useRef(initialValue)
```

Devuelve un objeto que es el current

Usar en efectos o event handlers

común utilizar una ref para manipular el DOM