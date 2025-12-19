import "./App.css"
import {
  UseState,
  UseReducer,
  UseRef,
  UseImperativeHandle,
  UseCallback,
} from "@/hooks"
import UseActionState from "./hooks/useActionState/useActionState"
import UseTransition from "./hooks/useTransition/UseTransition"
import UseDebugValue from "./hooks/useDebugValue/UseDebugValue"
import UseOptimistic from "./hooks/useOptimistic/UseOptimistic"
import UseDeferredValue from "./hooks/useDeferredValue/UseDeferredValue"
import UseEffect from "./hooks/useEffect/UseEffect"
import UseId from "./hooks/useId/UseId"
import UseInsertionEffect from "./hooks/useInsertionEffect/UseInsertionEffect"
import UseLayoutEffect from "./hooks/useLayoutEffect/UseLayoutEffect"
import Playground from "./playground/playground"
import Array from "./lib/Array"

const menuItems = [
  {
    id: "useActionState",
    icon: "📋",
    label: "UseActionState",
    component: UseActionState,
  },
  {
    id: "useCallback",
    icon: "⚡",
    label: "useCallback",
    component: UseCallback,
  },
  {
    id: "useDebugValue",
    icon: "🔍",
    label: "useDebugValue",
    component: UseDebugValue,
  },
  {
    id: "useDeferredValue",
    icon: "⏱️",
    label: "useDeferredValue",
    component: UseDeferredValue,
  },
  {
    id: "useEffect",
    icon: "🔄",
    label: "useEffect",
    component: UseEffect,
  },
  {
    id: "useId",
    icon: "🆔",
    label: "useId",
    component: UseId,
  },
  {
    id: "useImperativeHandle",
    icon: "🎯",
    label: "useImperativeHandle",
    component: UseImperativeHandle,
  },
  {
    id: "useInsertionEffect",
    icon: "💉",
    label: "useInsertionEffect",
    component: UseInsertionEffect,
  },
  {
    id: "useLayoutEffect",
    icon: "📐",
    label: "useLayoutEffect",
    component: UseLayoutEffect,
  },
  {
    id: "useOptimistic",
    icon: "✨",
    label: "useOptimistic",
    component: UseOptimistic,
  },

  { id: "useReducer", icon: "🔄", label: "useReducer", component: UseReducer },
  { id: "useRef", icon: "🔗", label: "useRef", component: UseRef },

  { id: "useState", icon: "📦", label: "useState", component: UseState },
  {
    id: "useTransition",
    icon: "🔄",
    label: "useTransition",
    component: UseTransition,
  },
]

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="app-layout">
      {/* Side Menu */}
      <aside className="side-menu">
        <div className="side-menu-content">
          <h2 className="side-menu-title">🪝 React Hooks</h2>
          <nav className="side-menu-nav">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="menu-item"
              >
                <span className="menu-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* <Playground /> */}
        <Array />

        {menuItems.map((item) => (
          <div key={item.id} id={item.id}>
            <item.component />
          </div>
        ))}
      </main>
    </div>
  )
}

export default App
