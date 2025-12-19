const Array = () => {
  const array = ["a", "b", "c", "d", "f", "g"]

  // const arrayObj = [
  //   { x: "a" },
  //   { x: "b" },
  //   { x: "c" },
  //   { x: "d" },
  //   { x: "f" },
  //   { x: "g" },
  // ]

  array.forEach((e) => console.log(e)) // solo imprime, no retorna nada  console.log(forEach)

  return (
    <div>
      <div>at: {array.at(2)}</div>

      <div>array[2]: {array[2]}</div>

      <div>concat: {array.concat(array)}</div>

      <div>...array: {[...array, ...array]}</div>

      <div>entries: {array.entries()}</div>

      <div>
        every (todos son string):
        {array.every((e) => typeof e === "string").toString()}
      </div>

      <div>
        every (todos son number):
        {array.every((e) => typeof e === "number").toString()}
      </div>

      <div>filter: {array.filter((e) => e === "a" || e === "b")}</div>

      <div>find: {array.find((e) => e === "a")}</div>

      <div>findIndex: {array.findIndex((e) => e === "a")}</div>

      <div>flat: {[[[...array]], [...array]].flat()}</div>

      <div>{[...array, [...array]].flatMap((e) => e)}</div>

      {/* <div>at: {array.includes()}</div> */}

      <div>Array {array.map((a) => a)}</div>

      <div>{array.copyWithin(0, 1)}</div>

      <div>fill: {array.fill("d", 1, 6)}</div>

      
    </div>
  )
}

export default Array
