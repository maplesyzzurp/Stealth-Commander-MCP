export interface GooeySvgFilterProps {
  id?: string;
  strength?: number;
}

export function GooeySvgFilter({ id = 'gooey-filter', strength = 10 }: GooeySvgFilterProps) {
  return (
    <svg className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
      <defs>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation={strength} result="goo-blur" />
          <feColorMatrix
            in="goo-blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

export default GooeySvgFilter;
