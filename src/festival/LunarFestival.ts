import { AbstractTyme } from "../base/AbstractTyme";
import { FestivalType } from "../base/enums";
import { LunarDay } from "../lunar/LunarDay";
import { SolarDay } from "../solar/SolarDay";
import { SolarTerm } from "../solar/SolarTerm";
import { I18n } from "../base/I18n";

export class LunarFestival extends AbstractTyme {
    static NAMES: string[] = ['春节', '元宵节', '龙头节', '上巳节', '清明节', '端午节', '七夕节', '中元节', '中秋节', '重阳节', '冬至节', '腊八节', '除夕'];
    static DATA: string = '@0000101@0100115@0200202@0300303@04107@0500505@0600707@0700715@0800815@0900909@10124@1101208@122';
    protected type: FestivalType;
    protected index: number;
    protected day: LunarDay;
    protected name: string;
    protected solarTerm: SolarTerm | null;

    protected constructor(type: FestivalType, day: LunarDay, solarTerm: SolarTerm | null, data: string) {
        super();
        this.type = type;
        this.day = day;
        this.solarTerm = solarTerm;
        this.index = parseInt(data.substring(1, 3), 10);
        this.name = LunarFestival.NAMES[this.index];
    }

    static fromIndex(year: number, index: number): LunarFestival | null {
        if (index < 0 || index >= LunarFestival.NAMES.length) {
            return null;
        }

        const is: string = (index < 10 ? '0' : '') + index;
        const matcher: RegExpExecArray | null = new RegExp(`@${is}\\d+`, 'g').exec(LunarFestival.DATA);
        if (matcher) {
            const data: string = matcher[0];
            const type: number = data.charCodeAt(3) - 48;
            switch (type) {
                case 0:
                    return new LunarFestival(FestivalType.DAY, LunarDay.fromYmd(year, parseInt(data.substring(4, 6), 10), parseInt(data.substring(6), 10)), null, data);
                case 1:
                    const solarTerm: SolarTerm = SolarTerm.fromIndex(year, parseInt(data.substring(4), 10));
                    return new LunarFestival(FestivalType.TERM, solarTerm.getSolarDay().getLunarDay(), solarTerm, data);
                case 2:
                    return new LunarFestival(FestivalType.EVE, LunarDay.fromYmd(year + 1, 1, 1).next(-1), null, data);
                default:
            }
        }

        return null;
    }

    static fromYmd(year: number, month: number, day: number): LunarFestival | null {
        const m: string = (month < 10 ? '0' : '') + month;
        const d: string = (day < 10 ? '0' : '') + day;
        let matcher: RegExpExecArray | null = new RegExp(`@\\d{2}0${m}${d}`, 'g').exec(LunarFestival.DATA);
        if (matcher) {
            return new LunarFestival(FestivalType.DAY, LunarDay.fromYmd(year, month, day), null, matcher[0]);
        }

        const lunarDay: LunarDay = LunarDay.fromYmd(year, month, day);
        const solarDay: SolarDay = lunarDay.getSolarDay();
        const reg: RegExp = new RegExp(`@\\d{2}1\\d{2}`, 'g');
        while (matcher = reg.exec(LunarFestival.DATA)) {
            const data: string = matcher[0];
            const term: SolarTerm = SolarTerm.fromIndex(year, parseInt(data.substring(4), 10));
            const termDay: SolarDay = term.getSolarDay();
            if (termDay.getYear() === solarDay.getYear() && termDay.getMonth() === solarDay.getMonth() && termDay.getDay() === solarDay.getDay()) {
                return new LunarFestival(FestivalType.TERM, lunarDay, term, data);
            }
        }

        if (Math.abs(month) === 12 && day > 28) {
            matcher = new RegExp(`@\\d{2}2`, 'g').exec(LunarFestival.DATA);
            if (matcher) {
                if (lunarDay.next(1).getYear() != year) {
                    return new LunarFestival(FestivalType.EVE, lunarDay, null, matcher[0]);
                }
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

    getDay(): LunarDay {
        return this.day;
    }

    getType(): FestivalType {
        return this.type;
    }

    getSolarTerm(): SolarTerm | null {
        return this.solarTerm;
    }

    toString(): string {
        return I18n.getMessage(`${this.day} ${this.name}`)
    }

    next(n: number): LunarFestival {
        const size: number = LunarFestival.NAMES.length;
        const i: number = this.index + n;
        return LunarFestival.fromIndex(~~((this.day.getYear() * size + i) / size), this.indexOf(i, size)) as LunarFestival;
    }
}
