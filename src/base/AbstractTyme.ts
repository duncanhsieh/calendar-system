import { AbstractCulture } from "./AbstractCulture";
import { Tyme } from "./types";

export abstract class AbstractTyme extends AbstractCulture implements Tyme {
    abstract next(n: number): Tyme | null;
}
