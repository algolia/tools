const specHasScope = (spec, scope) => [].concat(spec.scope).includes(scope);

const toParamItem = (specs, paramName) => ({
    ...specs[paramName],
    type: 'param',
    name: paramName,
    param_name: paramName,
    label: paramName,
});

const toValueItems = (specs, paramName) => (specs[paramName].values || []).map((value) => {
    const isLabelled = value !== null && typeof value === 'object';
    const name = isLabelled ? value.name : value;
    return {
        type: 'value',
        value_type: specs[paramName].value_type,
        name,
        param_name: paramName,
        display_name: String(name),
        label: isLabelled ? `${name} (${value.label})` : String(name),
    };
});

export const paramItems = (specs, scope) => {
    const names = Object.keys(specs).filter((name) => specHasScope(specs[name], scope));
    return [
        ...names.map((name) => toParamItem(specs, name)),
        ...names.flatMap((name) => toValueItems(specs, name)
            .map((item) => ({ ...item, label: `${name}: ${item.label}` }))),
    ];
};

export const valueItems = (specs, paramName) => specs[paramName] ? toValueItems(specs, paramName) : [];

const toWords = (query) => query.toLowerCase().split(/\s+/).filter(Boolean);

export const searchItems = (items, query, displayAttributeName, limit) => {
    const words = toWords(query);
    if (words.length === 0) return items.slice(0, limit);

    const display = (item) => item[displayAttributeName].toLowerCase();
    const rank = (item) => [
        item.type === 'param' ? 0 : 1,
        display(item).startsWith(words[0]) ? 0 : 1,
        display(item).includes(words[0]) ? 0 : 1,
        display(item).length,
    ];

    return items
        .filter((item) => words.every((word) => item.label.toLowerCase().includes(word)))
        .map((item) => ({ item, rank: rank(item) }))
        .sort((a, b) => {
            const i = a.rank.findIndex((value, index) => value !== b.rank[index]);
            return i === -1 ? display(a.item).localeCompare(display(b.item)) : a.rank[i] - b.rank[i];
        })
        .slice(0, limit)
        .map(({ item }) => item);
};

export const highlightParts = (text, query) => {
    const words = toWords(query)
        .sort((a, b) => b.length - a.length)
        .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (words.length === 0) return [{ value: text, highlighted: false }];

    return text
        .split(new RegExp(`(${words.join('|')})`, 'i'))
        .map((value, index) => ({ value, highlighted: index % 2 === 1 }))
        .filter((part) => part.value);
};
