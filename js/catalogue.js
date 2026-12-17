/* 1. Загрузить данные из books.json и series.json с помощью fetch().
2. Преобразовать ответы в JavaScript-объекты с помощью .json().
3. Перебрать циклы из series.json.
4. Для каждого цикла найти соответствующие книги по ID из series.bookIds.
5. Создать HTML-секцию на основе <template>.
6. Заполнить её названием, описанием и карточками книг.
7. Добавить секцию в #catalogue. */


async function loadBooks() {
    try{
        const respons = await fetch('data/books.json')
        const books = respons.json();
        console.log(books)
    }
    catch (error) {
        console.error('Error loading books:', error);
    }
}


loadBooks();