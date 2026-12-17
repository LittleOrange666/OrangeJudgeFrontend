export interface BAEffects {
    ready(): Promise<unknown>;
    clear(): void;
    emit(x: number, y: number): Promise<void>;
    setEnabled(value: boolean): void;
    destroy(): void;
}

export function install(options?: { root?: Document | Element, enabled?: boolean }): BAEffects;
