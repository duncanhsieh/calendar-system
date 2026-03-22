import { EightChar } from "./EightChar";
import { LunarHour } from "../lunar/LunarHour";
import { EightCharProvider } from "../base/types";

export class DefaultEightCharProvider implements EightCharProvider {
    getEightChar(hour: LunarHour): EightChar {
        return hour.getSixtyCycleHour().getEightChar();
    }
}
