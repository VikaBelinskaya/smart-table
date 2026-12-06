export function initSorting(columns) {
    return (query, state, action) => {
        let field;
        let order;

        columns.forEach(column => {
            if (column.checked) {
                field = column.name;
                order = column.dataset.order;
            }
        });

        const newQuery = { ...query };

        if (field && order && order !== 'none') {
            newQuery.sort = `${field}:${order}`;
        } else {
            delete newQuery.sort;
        }

        return newQuery;
    };
}