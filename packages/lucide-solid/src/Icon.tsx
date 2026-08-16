import { For, useContext } from 'solid-js';
import { Dynamic } from '@solidjs/web';
import defaultAttributes from './defaultAttributes';
import { IconNode, LucideProps } from './types';
import { LucideContext } from './context';
import { hasA11yProp, mergeClasses, toKebabCase, toPascalCase } from '@lucide/shared';

interface IconProps {
  name?: string;
  iconNode: IconNode;
}

const Icon = (props: LucideProps & IconProps) => {
  const {
    color,
    size,
    strokeWidth,
    children,
    class: className,
    name,
    iconNode,
    absoluteStrokeWidth,
    ...rest
  } = props;

  const globalProps = useContext(LucideContext);

  return (
    <svg
      {...defaultAttributes}
      width={size ?? globalProps.size ?? defaultAttributes.width}
      height={size ?? globalProps.size ?? defaultAttributes.height}
      stroke={color ?? globalProps.color ?? defaultAttributes.stroke}
      stroke-width={
        (absoluteStrokeWidth ?? globalProps.absoluteStrokeWidth) === true
          ? (Number(
              strokeWidth ??
                globalProps.strokeWidth ??
                defaultAttributes['stroke-width'],
            ) *
              24) /
            Number(size ?? globalProps.size)
          : Number(
              strokeWidth ??
                globalProps.strokeWidth ??
                defaultAttributes['stroke-width'],
            )
      }
      class={mergeClasses(
        'lucide',
        'lucide-icon',
        globalProps.class,
        ...(name != null
          ? [
              `lucide-${toKebabCase(toPascalCase(name))}`,
              `lucide-${toKebabCase(name)}`,
            ]
          : []),
        className,
      )}
      aria-hidden={!children && !hasA11yProp(rest) ? 'true' : undefined}
      {...rest}
    >
      <For each={iconNode}>
        {([elementName, attrs]) => {
          return (
            <Dynamic
              component={elementName}
              {...attrs}
            />
          );
        }}
      </For>
    </svg>
  );
};

export default Icon;
