import { bookDetailsResolver } from "../../shared/resolvers/book-details.resolver";
import { BookDetailsComponent } from "./book-details/book-details.component";
import { BookListComponent } from "./book-list/book-list.component";

export const routes = [
    {
        path: 'list',
        component: BookListComponent
    },
    {
        path: 'details/:id',
        resolve: {
            book: bookDetailsResolver
        },
        component: BookDetailsComponent
    },
]