import { Direction } from "../culture/Direction";
import { HideHeavenStemType, YinYang } from "../base/enums";
import { HeavenStem } from "./HeavenStem";
import { HideHeavenStem } from "./HideHeavenStem";
import { LoopTyme } from "../base/LoopTyme";
import { PengZuEarthBranch } from "../culture/PengZuEarthBranch";
import { Zodiac } from "../culture/Zodiac";
import { Element } from "../culture/Element";

export class EarthBranch extends LoopTyme {
    static NAMES: string[] = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

    protected constructor(indexOrName: number | string) {
        super(EarthBranch.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): EarthBranch {
        return new EarthBranch(EarthBranch.numeric(index, 'earth branch index'));
    }

    static fromName(name: string): EarthBranch {
        return new EarthBranch(name);
    }

    next(n: number): EarthBranch {
        return EarthBranch.fromIndex(this.nextIndex(n));
    }

    getElement(): Element {
        return Element.fromIndex([4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4][this.index]);
    }

    getYinYang(): YinYang {
        return this.index % 2 === 0 ? YinYang.YANG : YinYang.YIN;
    }

    getHideHeavenStemMain(): HeavenStem {
        return HeavenStem.fromIndex([9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8][this.index]);
    }

    getHideHeavenStemMiddle(): HeavenStem | null {
        const n: number = [-1, 9, 2, -1, 1, 6, 5, 3, 8, -1, 7, 0][this.index];
        return n === -1 ? null : HeavenStem.fromIndex(n);
    }

    getHideHeavenStemResidual(): HeavenStem | null {
        const n: number = [-1, 7, 4, -1, 9, 4, -1, 1, 4, -1, 3, -1][this.index];
        return n === -1 ? null : HeavenStem.fromIndex(n);
    }

    getHideHeavenStems(): HideHeavenStem[] {
        const l: HideHeavenStem[] = [];
        l.push(new HideHeavenStem(this.getHideHeavenStemMain(), HideHeavenStemType.MAIN));
        let o: HeavenStem | null = this.getHideHeavenStemMiddle();
        if (o) {
            l.push(new HideHeavenStem(o, HideHeavenStemType.MIDDLE));
        }

        o = this.getHideHeavenStemResidual();
        if (o) {
            l.push(new HideHeavenStem(o, HideHeavenStemType.RESIDUAL));
        }

        return l;
    }

    getZodiac(): Zodiac {
        return Zodiac.fromIndex(this.index);
    }

    getDirection(): Direction {
        return Direction.fromIndex([0, 4, 2, 2, 4, 8, 8, 4, 6, 6, 4, 0][this.index]);
    }

    getOpposite(): EarthBranch {
        return this.next(6);
    }

    getOminous(): Direction {
        return Direction.fromIndex([8, 2, 0, 6][this.index % 4]);
    }

    getPengZuEarthBranch(): PengZuEarthBranch {
        return PengZuEarthBranch.fromIndex(this.index);
    }

    getCombine(): EarthBranch {
        return EarthBranch.fromIndex(1 - this.index);
    }

    getHarm(): EarthBranch {
        return EarthBranch.fromIndex(19 - this.index);
    }

    combine(target: EarthBranch): Element | null {
        return this.getCombine().equals(target) ? Element.fromIndex([2, 2, 0, 1, 3, 4, 2, 2, 4, 3, 1, 0][this.index]) : null;
    }
}
