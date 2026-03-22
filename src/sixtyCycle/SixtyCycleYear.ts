import { AbstractTyme } from "../base/AbstractTyme";
import { Direction } from "../culture/Direction";
import { NineStar } from "../culture/NineStar";
import { SixtyCycle } from "./SixtyCycle";
import { SixtyCycleMonth } from "./SixtyCycleMonth";
import { Twenty } from "../culture/Twenty";
import { I18n } from "../base/I18n";

export class SixtyCycleYear extends AbstractTyme {
    protected year: number;

    protected constructor(year: number | string) {
        super();
        const y: number = SixtyCycleYear.numeric(year, 'sixty cycle year');
        if (y < -1 || y > 9999) {
            throw new Error(`illegal sixty cycle year: ${year}`);
        }

        this.year = y;
    }

    static fromYear(year: number | string): SixtyCycleYear {
        return new SixtyCycleYear(year);
    }

    getYear(): number {
        return this.year;
    }

    getName(): string {
        return I18n.getMessage(`${this.getSixtyCycle().getName()}年`);
    }

    next(n: number): SixtyCycleYear {
        return SixtyCycleYear.fromYear(this.year + n);
    }

    getSixtyCycle(): SixtyCycle {
        return SixtyCycle.fromIndex(this.year - 4);
    }

    getTwenty(): Twenty {
        return Twenty.fromIndex(Math.floor((this.year - 1864) / 20));
    }

    getNineStar(): NineStar {
        return NineStar.fromIndex(63 + this.getTwenty().getSixty().getIndex() * 3 - this.getSixtyCycle().getIndex());
    }

    getJupiterDirection(): Direction {
        return Direction.fromIndex([0, 7, 7, 2, 3, 3, 8, 1, 1, 6, 0, 0][this.getSixtyCycle().getEarthBranch().getIndex()]);
    }

    getFirstMonth(): SixtyCycleMonth {
        return new SixtyCycleMonth(this, SixtyCycle.fromIndex(this.year * 12 - 46));
    }

    getMonths(): SixtyCycleMonth[] {
        const l: SixtyCycleMonth[] = [];
        const m: SixtyCycleMonth = this.getFirstMonth();
        l.push(m);
        for (let i: number = 1; i < 12; i++) {
            l.push(m.next(i));
        }

        return l;
    }
}
