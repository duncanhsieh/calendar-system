import { Culture } from "./types";
import { I18n } from "./I18n";

export abstract class AbstractCulture implements Culture {
    abstract getName(): string;

    toString(): string {
        return I18n.getMessage(this.getName());
    }

    equals(o: Culture): boolean {
        return o && o.toString() === this.toString();
    }

    protected indexOf(index: number, size: number): number {
        let i: number = index % size;
        if (i < 0) {
            i += size;
        }

        return i;
    }

    protected static numeric(n: number | string, name: string): number {
        const d: number = (typeof n === 'number') ? n : Number(n);
        if (isNaN(d)) {
            throw new Error(`illegal ${name}: ${n}`);
        }

        return d;
    }
}
