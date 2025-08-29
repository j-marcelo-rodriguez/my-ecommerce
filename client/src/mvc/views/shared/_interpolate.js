
export function interpolate(tpl, data) {
    return tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (data[k] ?? ''));
}
