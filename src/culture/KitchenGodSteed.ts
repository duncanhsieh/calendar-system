import { AbstractCulture } from "../base/AbstractCulture";
import { LunarDay } from "../lunar/LunarDay";
import { SixtyCycle } from "../sixtyCycle/SixtyCycle";
import { I18n } from "../base/I18n";

export class KitchenGodSteed extends AbstractCulture {
    static NUMBERS: string[] = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
    protected firstDaySixtyCycle: SixtyCycle;

    protected constructor(lunarYear: number | string) {
        super();
        this.firstDaySixtyCycle = LunarDay.fromYmd(lunarYear, 1, 1).getSixtyCycle();
    }

    static fromLunarYear(lunarYear: number | string): KitchenGodSteed {
        return new KitchenGodSteed(lunarYear);
    }

    protected byHeavenStem(n: number): string {
        return KitchenGodSteed.NUMBERS[this.firstDaySixtyCycle.getHeavenStem().stepsTo(n)];
    }

    protected byEarthBranch(n: number): string {
        return KitchenGodSteed.NUMBERS[this.firstDaySixtyCycle.getEarthBranch().stepsTo(n)];
    }

    getMouse(): string {
        return I18n.getMessage(`${this.byEarthBranch(0)}鼠偷粮`);
    }

    getGrass(): string {
        return I18n.getMessage(`草子${this.byEarthBranch(0)}分`);
    }

    getCattle(): string {
        return I18n.getMessage(`${this.byEarthBranch(1)}牛耕田`);
    }

    getFlower(): string {
        return I18n.getMessage(`花收${this.byEarthBranch(3)}分`);
    }

    getDragon(): string {
        return I18n.getMessage(`${this.byEarthBranch(4)}龙治水`);
    }

    getHorse(): string {
        return I18n.getMessage(`${this.byEarthBranch(6)}马驮谷`);
    }

    getChicken(): string {
        return I18n.getMessage(`${this.byEarthBranch(9)}鸡抢米`);
    }

    getSilkworm(): string {
        return I18n.getMessage(`${this.byEarthBranch(9)}姑看蚕`);
    }

    getPig(): string {
        return I18n.getMessage(`${this.byEarthBranch(11)}屠共猪`);
    }

    getField(): string {
        return I18n.getMessage(`甲田${this.byHeavenStem(0)}分`);
    }

    getCake(): string {
        return I18n.getMessage(`${this.byHeavenStem(2)}人分饼`);
    }

    getGold(): string {
        return I18n.getMessage(`${this.byHeavenStem(7)}日得金`);
    }

    getPeopleCakes(): string {
        return I18n.getMessage(`${this.byEarthBranch(2)}人${this.byHeavenStem(2)}丙`);
    }

    getPeopleHoes(): string {
        return I18n.getMessage(`${this.byEarthBranch(2)}人${this.byHeavenStem(3)}锄`);
    }

    getName(): string {
        return I18n.getMessage('灶马头');
    }
}
