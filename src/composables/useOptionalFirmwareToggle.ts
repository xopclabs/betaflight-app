import { computed, ref } from "vue";
import { getSetting, setSetting } from "./useMspSetting";

export function useOptionalFirmwareToggle(name: string) {
    const value = ref(false);
    const saved = ref<boolean | null>(null);
    const supported = computed(() => saved.value !== null);
    const changed = computed(() => supported.value && value.value !== saved.value);

    return {
        value,
        supported,
        changed,
        async load() {
            const setting = await getSetting(name);
            saved.value = setting === "ON" ? true : setting === "OFF" ? false : null;
            value.value = saved.value === true;
        },
        async write() {
            if (changed.value) {
                await setSetting(name, value.value ? "ON" : "OFF");
            }
        },
    };
}
