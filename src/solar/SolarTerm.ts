import { JulianDay } from "./JulianDay";
import { LoopTyme } from "../base/LoopTyme";
import { ShouXingUtil } from "../base/ShouXingUtil";
import { SolarDay } from "./SolarDay";

export class SolarTerm extends LoopTyme {
    static NAMES: string[] = ['冬至', '小寒', '大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪'];
    protected year: number;
    protected cursoryJulianDay: number;

    protected constructor(year: number | string, indexOrName: number | string) {
        super(SolarTerm.NAMES, indexOrName);
        let y: number = SolarTerm.numeric(year, 'solar term year');
        if (typeof indexOrName === 'number') {
            const size: number = SolarTerm.NAMES.length;
            y = ~~((y * size + indexOrName) / size);
        }

        const jd: number = Math.floor((y - 2000) * 365.2422 + 180);
        let w: number = Math.floor((jd - 355 + 183) / 365.2422) * 365.2422 + 355;
        if (ShouXingUtil.calcQi(w) > jd) {
            w -= 365.2422;
        }

        this.year = y;
        this.cursoryJulianDay = ShouXingUtil.calcQi(w + 15.2184 * this.index);
    }

    static fromIndex(year: number | string, index: number): SolarTerm {
        return new SolarTerm(year, index);
    }

    static fromName(year: number | string, name: string): SolarTerm {
        return new SolarTerm(year, name);
    }

    next(n: number): SolarTerm {
        const size: number = this.getSize();
        const i: number = this.index + n;
        return SolarTerm.fromIndex(~~((this.year * size + i) / size), this.indexOfBy(i));
    }

    isJie(): boolean {
        return this.index % 2 === 1;
    }

    isQi(): boolean {
        return this.index % 2 === 0;
    }

    getJulianDay(): JulianDay {
        return JulianDay.fromJulianDay(ShouXingUtil.qiAccurate2(this.cursoryJulianDay) + JulianDay.J2000);
    }

    getSolarDay(): SolarDay {
        return JulianDay.fromJulianDay(this.cursoryJulianDay + JulianDay.J2000).getSolarDay();
    }

    getYear(): number {
        return this.year;
    }

    getCursoryJulianDay(): number {
        return this.cursoryJulianDay;
    }
}
