"use client"
import { createContext, useContext, useState, type Dispatch, type SetStateAction } from "react";

export interface ISubMenu {
  id: number,
  module_name: string,
  path: string,
  icon: string,
  child_modules?: ISubMenu[],
}
interface Imenu {
  id: number,
  module_name: string,
  path: string,
  icon: string,
  child_modules?: ISubMenu[],
}

type State<T> = [T, Dispatch<SetStateAction<T>>];

const ModulesContext = createContext<{ modules: State<Imenu[]>, loading: State<boolean> } | null>(null);

export function ModulesProvider({ children }: { children: React.ReactNode }) {
  const modules = useState<Imenu[]>([{ id: 0, module_name: '', child_modules: [], path: '', icon: '' }]);
  const loading = useState(true);
  return <ModulesContext.Provider value={{ modules, loading }}>{children}</ModulesContext.Provider>;
}

const useModulesContext = () => useContext(ModulesContext)!;
export const useModulesState = () => useModulesContext().modules;
export const useModuleLoadingState = () => useModulesContext().loading;
