export function initFiltering(elements) {

    // Заполнение списка продавцов
    const updateIndexes = (elements, indexes) => {
        Object.keys(indexes).forEach((elementName) => {
            elements[elementName].append(
                ...Object.values(indexes[elementName]).map(name => {
                    const el = document.createElement('option');
                    el.textContent = name;
                    el.value = name;
                    return el;
                })
            );
        });
    };

    // Формирование параметров фильтрации
    const applyFiltering = (query, state, action) => {

        // Обработка очистки полей фильтрации
        if (action && action.name === 'clear') {
            const field = action.dataset.field;

            Object.values(elements).forEach(element => {
                if (element && element.name === field) {
                    element.value = '';
                }
            });

            // Очищаем состояние фильтра
            state[field] = '';
        }

        const filter = {};

        Object.keys(elements).forEach(key => {
            if (elements[key]) {
                if (
                    ['INPUT', 'SELECT'].includes(elements[key].tagName) &&
                    elements[key].value
                ) {
                    filter[`filter[${elements[key].name}]`] = elements[key].value;
                }
            }
        });

        return Object.keys(filter).length
            ? Object.assign({}, query, filter)
            : query;
    };

    return {
        updateIndexes,
        applyFiltering
    };
}