import {sortMap} from "../lib/sort.js";

export function initSorting(columns) {
    return (query, state, action) => {
        let field;
        let order;

        columns.forEach(column => {
            if (column.checked) {
                field = sortMap[column.name];
                order = column.dataset.order;
            }
        });

        const sort = (field && order !== 'none')
            ? `${field}:${order}`
            : null;

        return sort
            ? Object.assign({}, query, { sort })
            : query;
    };
}