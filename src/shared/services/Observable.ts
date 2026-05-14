export type EventListener<T> = (value: T) => void;

export class Observable<T> {
    private listeners: Array<(value: T) => void> = [];

    public subscribe(listener: EventListener<T>) {
        this.listeners.push(listener);
    }

    public unsubscribe(listener: EventListener<T>) {
        this.listeners = this.listeners.filter(l => l !== listener);
    }

    public notify(value: T) {
        this.listeners.forEach(listener => listener(value));
    }
}
