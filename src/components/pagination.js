import {getPages} from "../lib/utils.js";

export const initPagination = ({pages, fromRow, toRow, totalRows}, createPage) => {

    // Подготавливаем шаблон кнопки страницы
    const pageTemplate = pages.firstElementChild.cloneNode(true);
    pages.firstElementChild.remove();

    // Количество страниц
    let pageCount;

    // Формируем параметры пагинации для запроса к серверу
    const applyPagination = (query, state, action) => {
        const limit = state.rowsPerPage;
        let page = state.page;

        // Обрабатываем действия с пагинатором
        if (action) switch(action.name) {
            case 'prev':
                page = Math.max(1, page - 1);
                break;
            case 'next':
                page = Math.min(pageCount, page + 1);
                break;
            case 'first':
                page = 1;
                break;
            case 'last':
                page = pageCount;
                break;
        }

        return Object.assign({}, query, {
            limit,
            page
        });
    };

    // Обновляем пагинатор после получения данных с сервера
    const updatePagination = (total, {page, limit}) => {
        pageCount = Math.ceil(total / limit);

        // Получаем список видимых страниц
        const visiblePages = getPages(page, pageCount, 5);

        pages.replaceChildren(...visiblePages.map(pageNumber => {
            const el = pageTemplate.cloneNode(true);

            return createPage(el, pageNumber, pageNumber === page);
        }));

        // Обновляем информацию о строках
        fromRow.textContent = total ? (page - 1) * limit + 1 : 0;
        toRow.textContent = Math.min(page * limit, total);
        totalRows.textContent = total;
    };

    return {
        updatePagination,
        applyPagination
    };
};