import { AbstractTyme } from "./AbstractTyme";
import { I18n } from "./I18n";

export abstract class LoopTyme extends AbstractTyme {
    protected names: string[];
    protected index: number;

    protected constructor(names: string[], indexOrName: number | string) {
        super();
        this.names = names;
        this.index = this.indexOfBy(indexOrName);
    }

    protected indexOfBy(indexOrName: number | string): number {
        if (typeof indexOrName === 'number') {
            return this.indexOf(indexOrName, this.getSize());
        } else {
            for (let i: number = 0, j: number = this.getSize(); i < j; i++) {
                if (this.names[i] === indexOrName) {
                    return i;
                }
            }
            throw new Error(`illegal name ${indexOrName}`);
        }
    }

    getName(): string {
        return I18n.getMessage(this.names[this.index]);
    }

    getIndex(): number {
        return this.index;
    }

    getSize(): number {
        return this.names.length;
    }

    protected nextIndex(n: number): number {
        return this.indexOfBy(this.index + n);
    }

    stepsTo(targetIndex: number): number {
        return this.indexOfBy(targetIndex - this.index);
    }

    stepsBackTo(targetIndex: number): number {
        const n: number = this.getSize();
        return -((this.index - targetIndex + n) % n);
    }

    stepsCloseTo(targetIndex: number): number {
        const d1: number = this.stepsTo(targetIndex);
        const d2: number = this.stepsBackTo(targetIndex);
        return d1 <= Math.abs(d2) ? d1 : d2;
    }
}
