import type { Request, Response } from 'express';

import { books } from '../data/Books.js';

import { Book } from '../models/Book.js';

export class BookController {

    static books(req: Request, res: any) {

        const viewData: any = {};

        viewData["books"] = books;

        res.render('books/books', viewData);
    }

    static show(req: any, res: any){

        const book = Book.findById(books, parseInt(req.params.id));

        res.render('books/show', { book: book })

    }
}