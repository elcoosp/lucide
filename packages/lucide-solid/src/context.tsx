import { createContext, type JSXElement } from 'solid-js';

export const LucideContext = createContext<{
  size?: number;
  color?: string;
  strokeWidth?: number;
  absoluteStrokeWidth?: boolean;
  class?: string;
}>({
  size: 24,
  color: 'currentColor',
  strokeWidth: 2,
  absoluteStrokeWidth: false,
  class: '',
});

interface LucideProviderProps {
  children: JSXElement;
  size?: number;
  color?: string;
  strokeWidth?: number;
  absoluteStrokeWidth?: boolean;
  class?: string;
}

export function LucideProvider(props: LucideProviderProps) {
  const {
    size,
    color,
    strokeWidth,
    absoluteStrokeWidth,
    class: className,
    ...rest
  } = props;

  const value = {
    size,
    color,
    strokeWidth,
    absoluteStrokeWidth,
    class: className,
  };

  return <LucideContext value={value}>{rest.children}</LucideContext>;
}
