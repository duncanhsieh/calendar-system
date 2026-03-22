import { Event } from "./Event";

export class EventManager {
    static REGEX: string = '(@[0-9A-Za-z_]{8})';
    static DATA: string = '';
    static CHARS: string = '0123456789ABCDEFGHIJKLMNOPQRSTU_VWXYZabcdefghijklmnopqrstuvwxyz';

    static remove(name: string): void {
        EventManager.DATA = EventManager.DATA.replace(EventManager.REGEX + name, '');
    }

    static saveOrUpdate(name: string, data: string): void {
        const o: string = EventManager.REGEX + name;
        const matcher: RegExpExecArray | null = new RegExp(o, 'g').exec(EventManager.DATA);
        if (matcher) {
            EventManager.DATA = EventManager.DATA.replace(o, '');
        } else {
            EventManager.DATA += data;
        }
    }

    static updateData(name: string, data: string): void {
        Event.validate(data);
        EventManager.saveOrUpdate(name, data);
    }

    static update(name: string, e: Event): void {
        EventManager.saveOrUpdate(name, e.getData() + (e.getName() ? e.getName() : name));
    }
}
