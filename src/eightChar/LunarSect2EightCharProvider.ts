import { EightChar } from "./EightChar";
import { LunarHour } from "../lunar/LunarHour";
import { SixtyCycleHour } from "../sixtyCycle/SixtyCycleHour";
import { EightCharProvider } from "../base/types";

export class LunarSect2EightCharProvider implements EightCharProvider {
    getEightChar(hour: LunarHour): EightChar {
        const h: SixtyCycleHour = hour.getSixtyCycleHour();
        return new EightChar(h.getYear(), h.getMonth(), hour.getLunarDay().getSixtyCycle(), h.getSixtyCycle());
    }
}
