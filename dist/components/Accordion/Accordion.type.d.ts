import type { Component, ComponentItem } from '../../utils/types';
import type { HeadingLevel } from '../../utils/types/meta';
export interface Item extends ComponentItem<HTMLDetailsElement> {
    label: React.ReactNode;
    content: React.ReactNode;
    /**
     * @deprecated
     */
    headingLevel?: HeadingLevel;
}
export interface Accordion extends Component<'accordion', HTMLDivElement, Item> {
    allowOpenAll?: boolean;
}
//# sourceMappingURL=Accordion.type.d.ts.map