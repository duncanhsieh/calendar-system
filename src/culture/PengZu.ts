import { AbstractCulture } from "../base/AbstractCulture";
import { PengZuEarthBranch } from "./PengZuEarthBranch";
import { PengZuHeavenStem } from "./PengZuHeavenStem";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { I18n } from "../base/I18n";

export class PengZu extends AbstractCulture {
    protected pengZuHeavenStem: PengZuHeavenStem;
    protected pengZuEarthBranch: PengZuEarthBranch;

    protected constructor(sixtyCycle: SixtyCycle) {
        super();
        this.pengZuHeavenStem = PengZuHeavenStem.fromIndex(sixtyCycle.getHeavenStem().getIndex());
        this.pengZuEarthBranch = PengZuEarthBranch.fromIndex(sixtyCycle.getEarthBranch().getIndex());
    }

    static fromSixtyCycle(sixtyCycle: SixtyCycle): PengZu {
        return new PengZu(sixtyCycle);
    }

    getName(): string {
        return I18n.getMessage(`${this.pengZuHeavenStem.getName()} ${this.pengZuEarthBranch.getName()}`);
    }

    getPengZuHeavenStem(): PengZuHeavenStem {
        return this.pengZuHeavenStem;
    }

    getPengZuEarthBranch(): PengZuEarthBranch {
        return this.pengZuEarthBranch;
    }
}
