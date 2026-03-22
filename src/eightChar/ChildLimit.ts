import { ChildLimitInfo } from "./ChildLimitInfo";
import { DecadeFortune } from "./DecadeFortune";
import { DefaultChildLimitProvider } from "./DefaultChildLimitProvider";
import { EightChar } from "./EightChar";
import { Gender, YinYang } from "../base/enums";
import { Fortune } from "./Fortune";
import { LunarYear } from "../lunar/LunarYear";
import { SixtyCycleYear } from "../sixtyCycle/SixtyCycleYear";
import { SolarTerm } from "../solar/SolarTerm";
import { SolarTime } from "../solar/SolarTime";
import { ChildLimitProvider } from "../base/types";

export class ChildLimit {
    static provider: ChildLimitProvider = new DefaultChildLimitProvider();
    protected eightChar: EightChar;
    protected gender: Gender;
    protected forward: boolean;
    protected info: ChildLimitInfo;

    protected constructor(birthTime: SolarTime, gender: Gender) {
        this.gender = gender;
        this.eightChar = birthTime.getLunarHour().getEightChar();
        const yang: boolean = YinYang.YANG == this.eightChar.getYear().getHeavenStem().getYinYang();
        const man: boolean = Gender.MAN == gender;
        this.forward = (yang && man) || (!yang && !man);
        let term: SolarTerm = birthTime.getTerm();
        if (!term.isJie()) {
            term = term.next(-1);
        }

        if (this.forward) {
            term = term.next(2);
        }

        this.info = ChildLimit.provider.getInfo(birthTime, term);
    }

    static fromSolarTime(birthTime: SolarTime, gender: Gender): ChildLimit {
        return new ChildLimit(birthTime, gender);
    }

    getEightChar(): EightChar {
        return this.eightChar;
    }

    getGender(): Gender {
        return this.gender;
    }

    getYearCount(): number {
        return this.info.getYearCount();
    }

    getMonthCount(): number {
        return this.info.getMonthCount();
    }

    getDayCount(): number {
        return this.info.getDayCount();
    }

    getHourCount(): number {
        return this.info.getHourCount();
    }

    getMinuteCount(): number {
        return this.info.getMinuteCount();
    }

    getStartTime(): SolarTime {
        return this.info.getStartTime();
    }

    getEndTime(): SolarTime {
        return this.info.getEndTime();
    }

    isForward(): boolean {
        return this.forward;
    }

    getStartDecadeFortune(): DecadeFortune {
        return DecadeFortune.fromChildLimit(this, 0);
    }

    getDecadeFortune(): DecadeFortune {
        return DecadeFortune.fromChildLimit(this, -1);
    }

    getStartFortune(): Fortune {
        return Fortune.fromChildLimit(this, 0);
    }

    /** @deprecated */
    getEndLunarYear(): LunarYear {
        return LunarYear.fromYear(this.getStartTime().getLunarHour().getYear() + this.getEndTime().getYear() - this.getStartTime().getYear());
    }

    getStartSixtyCycleYear(): SixtyCycleYear {
        return SixtyCycleYear.fromYear(this.getStartTime().getYear());
    }

    getEndSixtyCycleYear(): SixtyCycleYear {
        return SixtyCycleYear.fromYear(this.getEndTime().getYear());
    }

    getStartAge(): number {
        return 1;
    }

    getEndAge(): number {
        const n: number = this.getEndSixtyCycleYear().getYear() - this.getStartSixtyCycleYear().getYear();
        return Math.max(n, 1);
    }
}
