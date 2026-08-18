import { For, useContext } from 'solid-js';
import { Dynamic, mergeProps } from '@solidjs/web';
import defaultAttributes from './defaultAttributes';
import { IconNode, LucideProps } from './types';
import { LucideContext } from './context';
import { hasA11yProp, mergeClasses, toKebabCase, toPascalCase } from '@lucide/shared';

interface IconProps {
  name?: string;
  iconNode: IconNode;
}

const Icon = (props: LucideProps & IconProps) => {
  const globalProps = useContext(LucideContext);

  // Solid 2.0 rc.0: reading props must happen inside a tracking scope (JSX or
  // mergeProps), not via a top-level destructure — otherwise the strict mode
  // flags STRICT_READ_UNTRACKED. mergeProps reads the known keys reactively and
  // overrides them; the remaining keys become `rest`. We null out children /
  // iconNode so they don't leak onto the <svg> element.
  const merged = mergeProps(props, {
    get width() {
      return props.size ?? globalProps.size ?? defaultAttributes.width;
    },
    get height() {
      return props.size ?? globalProps.size ?? defaultAttributes.height;
    },
    get stroke() {
      return props.color ?? globalProps.color ?? defaultAttributes.stroke;
    },
    get class() {
      return mergeClasses(
        'lucide',
        'lucide-icon',
        globalProps.class,
        ...(props.name != null
          ? [
              `lucide-${toKebabCase(toPascalCase(props.name))}`,
              `lucide-${toKebabCase(props.name)}`,
            ]
          : []),
        props.class,
      );
    },
    get 'stroke-width'() {
      return (props.absoluteStrokeWidth ?? globalProps.absoluteStrokeWidth) === true
        ? (Number(props.strokeWidth ?? globalProps.strokeWidth ?? defaultAttributes['stroke-width']) * 24) /
            Number(props.size ?? globalProps.size)
        : Number(props.strokeWidth ?? globalProps.strokeWidth ?? defaultAttributes['stroke-width']);
    },
    get 'aria-hidden'() {
      return !props.children && !hasA11yProp(props) ? 'true' : undefined;
    },
    children: undefined,
    iconNode: undefined,
  });

  return (
    <svg {...defaultAttributes} {...merged}>
      <For each={props.iconNode}>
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
