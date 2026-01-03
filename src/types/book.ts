export interface Book {
    id: number;
    title: string;
    author: string;
    description: string;
    isbn: string;
    price: number;
    publisher: string;
    publicationYear: number;
    pageCount: number;
    language: string;
    coverImageUrl: string;
    category: BookCategory;
    stockQuantity: number;
    averageRating: number;
    reviewCount: number;
    createdAt: string;
    updatedAt: string;
}

export type BookCategory = 
  | 'FICTION' 
  | 'NON_FICTION' 
  | 'SCIENCE' 
  | 'TECHNOLOGY'
  | 'HISTORY' 
  | 'BIOGRAPHY' 
  | 'FANTASY' 
  | 'MYSTERY'
  | 'ROMANCE' 
  | 'SELF_HELP' 
  | 'BUSINESS' 
  | 'COOKING';

export interface BookFilter {
    category?: BookCategory;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: 'title' | 'price' | 'averageRating' | 'createdAt';
    sortDir?: 'asc' | 'desc';
}

export interface PaginateBooks {
    content: Book[];
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
}

export interface Review {
    id: number;
    bookId: number;
    userId: number;
    userFullName: string;
    rating: number;
    comment: string;
    createdAt: string;
    updatedAt: string;
}