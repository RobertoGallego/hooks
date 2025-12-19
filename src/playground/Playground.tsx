import { useState } from "react"

const Playground = () => {
  const [ok, setOk] = useState(0)

  const [,] = useState(() => {
    console.log("initializer")
  })

  const [,] = useState(console.log("initializer 2"))

  // console.log("ok first", ok)

  const handleClick = () => {
    setOk((prev) => prev + 1)
    setOk((prev) => prev + 1)
    setOk((prev) => prev + 1)

    console.log("ok click", ok)
  }

  // console.log("ok end", ok)

  return (
    <div
      style={{
        borderRadius: 10,
        border: "8px solid #232323",
        backgroundColor: "#232323",
        marginTop: 50,
        marginLeft: 50,
        display: "inline-flex",
        cursor: "pointer",
      }}
    >
      <button
        onClick={handleClick}
        style={{
          borderRadius: 6,
          backgroundColor: "#414141",
          boxShadow: "0 2px 4px rgba(19, 19, 19, 0.4)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span>
            Debug the fickering <span style={{ color: "#dc6edc" }}>@Flag</span>{" "}
            material
          </span>

          <div
            style={{
              marginLeft: 10,
              backgroundColor: "#5a5a5a",
              borderRadius: "100%",
              width: 24,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ↑
          </div>
        </div>
      </button>
    </div>
  )
}

export default Playground
