import { createContext, useContext } from 'react'
import RootStore from './RootStore'

const rootStore = new RootStore()
const StoreContext = createContext(rootStore)

export function StoreProvider({ children }) {
  return (
    <StoreContext.Provider value={rootStore}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  return useContext(StoreContext)
}
