import { AbstractTyme } from "../base/AbstractTyme";
import { FestivalType } from "../base/enums";
import { SolarDay } from "../solar/SolarDay";
import { I18n } from "../base/I18n";

export class SolarFestival extends AbstractTyme {
    static NAMES: string[] = ['元旦', '妇女节', '植树节', '劳动节', '青年节', '儿童节', '建党节', '建军节', '教师节', '国庆节'];
    static DATA: string = '@00001011950@01003081950@02003121979@03005011950@04005041950@05006011950@06007011941@07008011933@08009101985@09010011950';
    protected type: FestivalType;
    protected index: number;
    protected day: SolarDay;
    protected name: string;
    protected startYear: number;

    protected constructor(type: FestivalType, day: SolarDay, startYear: number, data: string) {
        super();
        this.type = type;
        this.day = day;
        this.startYear = startYear;
        this.index = parseInt(data.substring(1, 3), 10);
        this.name = SolarFestival.NAMES[this.index];
    }

    static fromIndex(year: number, index: number): SolarFestival | null {
        if (index < 0 || index >= SolarFestival.NAMES.length) {
            return null;
        }

        const is: string = (index < 10 ? '0' : '') + index;
        const matcher: RegExpExecArray | null = new RegExp(`@${is}\\d+`, 'g').exec(SolarFestival.DATA);
        if (matcher) {
            const data: string = matcher[0];
            const type: number = data.charCodeAt(3) - 48;
            if (type === 0) {
                const startYear: number = parseInt(data.substring(8), 10);
                if (year >= startYear) {
                    return new SolarFestival(FestivalType.DAY, SolarDay.fromYmd(year, parseInt(data.substring(4, 6), 10), parseInt(data.substring(6, 8), 10)), startYear, data);
                }
            }
        }

        return null;
    }

    static fromYmd(year: number, month: number, day: number): SolarFestival | null {
        const m: string = (month < 10 ? '0' : '') + month;
        const d: string = (day < 10 ? '0' : '') + day;
        const matcher: RegExpExecArray | null = new RegExp(`@\\d{2}0${m}${d}\\d+`, 'g').exec(SolarFestival.DATA);
        if (matcher) {
            const data: string = matcher[0];
            const startYear: number = parseInt(data.substring(8), 10);
            if (year >= startYear) {
                return new SolarFestival(FestivalType.DAY, SolarDay.fromYmd(year, month, day), startYear, data);
            }
        }

        return null;
    }

    getName(): string {
        return I18n.getMessage(this.name);
    }

    getIndex(): number {
        return this.index;
    }

    getDay(): SolarDay {
        return this.day;
    }

    getType(): FestivalType {
        return this.type;
    }

    getStartYear(): number {
        return this.startYear;
    }

    toString(): string {
        return I18n.getMessage(`${this.day} ${this.name}`)
    }

    next(n: number): SolarFestival | null {
        const size: number = SolarFestival.NAMES.length;
        const i: number = this.index + n;
        return SolarFestival.fromIndex(~~((this.day.getYear() * size + i) / size), this.indexOf(i, size));
    }
}
