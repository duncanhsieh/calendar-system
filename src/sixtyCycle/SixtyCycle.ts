import { EarthBranch } from "./EarthBranch";
import { HeavenStem } from "./HeavenStem";
import { LoopTyme } from "../base/LoopTyme";
import { PengZu } from "../culture/PengZu";
import { Sound } from "../culture/Sound";
import { Ten } from "../culture/Ten";

export class SixtyCycle extends LoopTyme {
    static NAMES: string[] = ['甲子', '乙丑', '丙寅', '丁卯', '戊辰', '己巳', '庚午', '辛未', '壬申', '癸酉', '甲戌', '乙亥', '丙子', '丁丑', '戊寅', '己卯', '庚辰', '辛巳', '壬午', '癸未', '甲申', '乙酉', '丙戌', '丁亥', '戊子', '己丑', '庚寅', '辛卯', '壬辰', '癸巳', '甲午', '乙未', '丙申', '丁酉', '戊戌', '己亥', '庚子', '辛丑', '壬寅', '癸卯', '甲辰', '乙巳', '丙午', '丁未', '戊申', '己酉', '庚戌', '辛亥', '壬子', '癸丑', '甲寅', '乙卯', '丙辰', '丁巳', '戊午', '己未', '庚申', '辛酉', '壬戌', '癸亥'];

    protected constructor(indexOrName: number | string) {
        super(SixtyCycle.NAMES, indexOrName);
    }

    static fromIndex(index: number | string): SixtyCycle {
        return new SixtyCycle(SixtyCycle.numeric(index, 'sixty cycle index'));
    }

    static fromName(name: string): SixtyCycle {
        return new SixtyCycle(name);
    }

    next(n: number): SixtyCycle {
        return SixtyCycle.fromIndex(this.nextIndex(n));
    }

    getHeavenStem(): HeavenStem {
        return HeavenStem.fromIndex(this.index % HeavenStem.NAMES.length);
    }

    getEarthBranch(): EarthBranch {
        return EarthBranch.fromIndex(this.index % EarthBranch.NAMES.length);
    }

    getSound(): Sound {
        return Sound.fromIndex(~~(this.index / 2));
    }

    getPengZu(): PengZu {
        return PengZu.fromSixtyCycle(this);
    }

    getTen(): Ten {
        return Ten.fromIndex(~~((this.getHeavenStem().getIndex() - this.getEarthBranch().getIndex()) / 2));
    }

    getExtraEarthBranches(): EarthBranch[] {
        const l: EarthBranch[] = [];
        l[0] = EarthBranch.fromIndex(10 + this.getEarthBranch().getIndex() - this.getHeavenStem().getIndex());
        l[1] = l[0].next(1);
        return l;
    }
}
