import { Direction } from "../culture/Direction";
import { EarthBranch } from "./EarthBranch";
import { YinYang } from "../base/enums";
import { LoopTyme } from "../base/LoopTyme";
import { PengZuHeavenStem } from "../culture/PengZuHeavenStem";
import { TenStar } from "../culture/TenStar";
import { Terrain } from "../culture/Terrain";
import { Element } from "../culture/Element";

export class HeavenStem extends LoopTyme {
    static NAMES: string[] = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];

    protected constructor(indexOrName: number | string) {
        super(HeavenStem.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): HeavenStem {
        return new HeavenStem(HeavenStem.numeric(index, 'heaven stem index'));
    }

    static fromName(name: string): HeavenStem {
        return new HeavenStem(name);
    }

    next(n: number): HeavenStem {
        return HeavenStem.fromIndex(this.nextIndex(n));
    }

    getElement(): Element {
        return Element.fromIndex(~~(this.index / 2));
    }

    getYinYang(): YinYang {
        return this.index % 2 === 0 ? YinYang.YANG : YinYang.YIN;
    }

    getTenStar(target: HeavenStem): TenStar {
        const targetIndex: number = target.getIndex();
        let offset: number = targetIndex - this.index;
        if (this.index % 2 !== 0 && targetIndex % 2 === 0) {
            offset += 2;
        }

        return TenStar.fromIndex(offset);
    }

    getDirection(): Direction {
        return this.getElement().getDirection();
    }

    getJoyDirection(): Direction {
        return Direction.fromIndex([7, 5, 1, 8, 3][this.index % 5]);
    }

    getYangDirection(): Direction {
        return Direction.fromIndex([1, 1, 6, 5, 7, 0, 8, 7, 2, 3][this.index]);
    }

    getYinDirection(): Direction {
        return Direction.fromIndex([7, 0, 5, 6, 1, 1, 7, 8, 3, 2][this.index]);
    }

    getWealthDirection(): Direction {
        return Direction.fromIndex([7, 1, 0, 2, 8][~~(this.index / 2)]);
    }

    getMascotDirection(): Direction {
        return Direction.fromIndex([3, 3, 2, 2, 0, 8, 1, 1, 5, 6][this.index]);
    }

    getPengZuHeavenStem(): PengZuHeavenStem {
        return PengZuHeavenStem.fromIndex(this.index);
    }

    getTerrain(earthBranch: EarthBranch): Terrain {
        const earthBranchIndex: number = earthBranch.getIndex();
        return Terrain.fromIndex([1, 6, 10, 9, 10, 9, 7, 0, 4, 3][this.index] + (YinYang.YANG == this.getYinYang() ? earthBranchIndex : -earthBranchIndex));
    }

    getCombine(): HeavenStem {
        return this.next(5);
    }

    combine(target: HeavenStem): Element | null {
        return this.getCombine().equals(target) ? Element.fromIndex(this.index + 2) : null;
    }
}
