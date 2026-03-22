import { AbstractTyme } from "../base/AbstractTyme";
import { Direction } from "../culture/Direction";
import { NineStar } from "../culture/NineStar";
import { SixtyCycle } from "./SixtyCycle";
import { SixtyCycleDay } from "./SixtyCycleDay";
import { SixtyCycleYear } from "./SixtyCycleYear";
import { SolarTerm } from "../solar/SolarTerm";
import { I18n } from "../base/I18n";

export class SixtyCycleMonth extends AbstractTyme {
    protected year: SixtyCycleYear;
    protected month: SixtyCycle;

    public constructor(year: SixtyCycleYear, month: SixtyCycle) {
        super();
        this.year = year;
        this.month = month;
    }

    static fromIndex(year: number | string, index: number | string): SixtyCycleMonth {
        return SixtyCycleYear.fromYear(year).getFirstMonth().next(SixtyCycleMonth.numeric(index, 'index'));
    }

    getSixtyCycleYear(): SixtyCycleYear {
        return this.year;
    }

    getYear(): SixtyCycle {
        return this.year.getSixtyCycle();
    }

    getIndexInYear(): number {
        return this.month.getEarthBranch().next(-2).getIndex();
    }

    getName(): string {
        return I18n.getMessage(this.month.getName() + '月');
    }

    toString(): string {
        return I18n.getMessage(this.year.toString() + this.getName());
    }

    next(n: number): SixtyCycleMonth {
        return new SixtyCycleMonth(SixtyCycleYear.fromYear(Math.floor((this.year.getYear() * 12 + this.getIndexInYear() + n) / 12)), this.month.next(n));
    }

    getFirstDay(): SixtyCycleDay {
        return SixtyCycleDay.fromSolarDay(SolarTerm.fromIndex(this.year.getYear(), 3 + this.getIndexInYear() * 2).getSolarDay());
    }

    getDays(): SixtyCycleDay[] {
        const l: SixtyCycleDay[] = [];
        let d: SixtyCycleDay = this.getFirstDay();
        while (d.getSixtyCycleMonth().equals(this)) {
            l.push(d);
            d = d.next(1);
        }

        return l;
    }

    getSixtyCycle(): SixtyCycle {
        return this.month;
    }

    getNineStar(): NineStar {
        let index: number = this.getSixtyCycle().getEarthBranch().getIndex();
        if (index < 2) {
            index += 3;
        }

        return NineStar.fromIndex(27 - this.year.getSixtyCycle().getEarthBranch().getIndex() % 3 * 3 - index);
    }

    getJupiterDirection(): Direction {
        const sixtyCycle: SixtyCycle = this.getSixtyCycle();
        const n: number = [7, -1, 1, 3][sixtyCycle.getEarthBranch().next(-2).getIndex() % 4];
        return n === -1 ? sixtyCycle.getHeavenStem().getDirection() : Direction.fromIndex(n);
    }
}
