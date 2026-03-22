import { JulianDay } from "../solar/JulianDay";
import { LoopTyme } from "../base/LoopTyme";
import { LunarDay } from "../lunar/LunarDay";
import { LunarMonth } from "../lunar/LunarMonth";
import { ShouXingUtil } from "../base/ShouXingUtil";
import { SolarDay } from "../solar/SolarDay";
import { SolarTime } from "../solar/SolarTime";

export class Phase extends LoopTyme {
    static NAMES: string[] = ['新月', '蛾眉月', '上弦月', '盈凸月', '满月', '亏凸月', '下弦月', '残月'];
    protected lunarYear: number;
    protected lunarMonth: number;

    protected constructor(lunarYear: number | string, lunarMonth: number | string, indexOrName: number | string) {
        super(Phase.NAMES, indexOrName);
        if (typeof indexOrName === 'number') {
            const m: LunarMonth = LunarMonth.fromYm(lunarYear, lunarMonth).next(~~(indexOrName / this.getSize()));
            this.lunarYear = m.getYear();
            this.lunarMonth = m.getMonthWithLeap();
        } else {
            this.lunarYear = Phase.numeric(lunarYear, 'lunar year');
            this.lunarMonth = Phase.numeric(lunarMonth, 'lunar month');
        }
    }

    static fromIndex(lunarYear: number | string, lunarMonth: number | string, index: number | string): Phase {
        return new Phase(lunarYear, lunarMonth, Phase.numeric(index, 'phase index'));
    }

    static fromName(lunarYear: number | string, lunarMonth: number | string, name: string): Phase {
        return new Phase(lunarYear, lunarMonth, name);
    }

    next(n: number): Phase {
        const size: number = this.getSize();
        let i: number = this.getIndex() + n;
        if (i < 0) {
            i -= size;
        }

        i = ~~(i / size);
        let m: LunarMonth = LunarMonth.fromYm(this.lunarYear, this.lunarMonth);
        if (i != 0) {
            m = m.next(i);
        }

        return Phase.fromIndex(m.getYear(), m.getMonthWithLeap(), this.nextIndex(n));
    }

    protected getStartSolarTime(): SolarTime {
        const n: number = Math.floor((this.lunarYear - 2000) * 365.2422 / 29.53058886);
        let i: number = 0;
        const jd: number = JulianDay.J2000 + ShouXingUtil.ONE_THIRD;
        const d: SolarDay = LunarDay.fromYmd(this.lunarYear, this.lunarMonth, 1).getSolarDay();
        while (true) {
            const t: number = ShouXingUtil.msaLonT((n + i) * ShouXingUtil.PI_2) * 36525;
            if (!JulianDay.fromJulianDay(jd + t  - ShouXingUtil.dtT(t)).getSolarDay().isBefore(d)) {
                break;
            }
            i++;
        }

        const r: number[] = [0, 90, 180, 270];
        const t: number = ShouXingUtil.msaLonT((n + i + r[~~(this.getIndex() / 2)] / 360.0) * ShouXingUtil.PI_2) * 36525;
        return JulianDay.fromJulianDay(jd + t - ShouXingUtil.dtT(t)).getSolarTime();
    }

    getSolarTime(): SolarTime {
        const t: SolarTime = this.getStartSolarTime();
        return this.getIndex() % 2 == 1 ? t.next(1) : t;
    }

    getSolarDay(): SolarDay {
        const d: SolarDay = this.getStartSolarTime().getSolarDay();
        return this.getIndex() % 2 == 1 ? d.next(1) : d;
    }
}
