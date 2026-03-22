import { AbstractCulture } from "../base/AbstractCulture";
import { Direction } from "./Direction";
import { Side } from "../base/enums";
import { FetusEarthBranch } from "./FetusEarthBranch";
import { FetusHeavenStem } from "./FetusHeavenStem";
import { LunarDay } from "../lunar/LunarDay";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { SixtyCycleDay } from "../sixtyCycle/SixtyCycleDay";
import { I18n } from "../base/I18n";

export class FetusDay extends AbstractCulture {
    protected fetusHeavenStem: FetusHeavenStem;
    protected fetusEarthBranch: FetusEarthBranch;
    protected side: Side;
    protected direction: Direction;

    protected constructor(sixtyCycle: SixtyCycle) {
        super();
        this.fetusHeavenStem = new FetusHeavenStem(sixtyCycle.getHeavenStem().getIndex() % 5);
        this.fetusEarthBranch = new FetusEarthBranch(sixtyCycle.getEarthBranch().getIndex() % 6);
        const index: number = [3, 3, 8, 8, 8, 8, 8, 1, 1, 1, 1, 1, 1, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, -9, -9, -9, -9, -9, -5, -5, -1, -1, -1, -3, -7, -7, -7, -7, -5, 7, 7, 7, 7, 7, 7, 2, 2, 2, 2, 2, 3, 3, 3, 3][sixtyCycle.getIndex()];
        this.side = index < 0 ? Side.IN : Side.OUT;
        this.direction = Direction.fromIndex(index);
    }

    static fromLunarDay(lunarDay: LunarDay): FetusDay {
        return new FetusDay(lunarDay.getSixtyCycle());
    }

    static fromSixtyCycleDay(sixtyCycleDay: SixtyCycleDay): FetusDay {
        return new FetusDay(sixtyCycleDay.getSixtyCycle());
    }

    getName(): string {
        let s: string = this.fetusHeavenStem.getName() + this.fetusEarthBranch.getName();
        if ('门门' === s) {
            s = '占大门';
        } else if ('碓磨碓' === s) {
            s = '占碓磨';
        } else if ('房床床' === s) {
            s = '占房床';
        } else if (s.indexOf('门') === 0) {
            s = '占' + s;
        }

        s += ' ';
        if (Side.IN == this.side) {
            s += '房内';
        } else {
            s += '外';
        }

        const directionName: string = this.direction.getName();
        if (Side.OUT == this.side && '北南西东'.indexOf(directionName) > -1) {
            s += '正';
        }

        s += directionName;
        return I18n.getMessage(s);
    }

    getSide(): Side {
        return this.side;
    }

    getDirection(): Direction {
        return this.direction;
    }

    getFetusHeavenStem(): FetusHeavenStem {
        return this.fetusHeavenStem;
    }

    getFetusEarthBranch(): FetusEarthBranch {
        return this.fetusEarthBranch;
    }
}
