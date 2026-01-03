export interface CartItem {
    id: number;
    bookId: number;
    bookTitle: string;
    bookAuthor: string;
    bookPrice: number;
    bookCoverImageUrl: string;
    quantity: number;
    subtotal: number;
}

export interface Cart {
    id: number;
    userId: number;
    userEmail: string;
    items: CartItem;
    totalAmount: number;
    createdAt: string;
    updatedAt: string;
}

export interface AddToCartRequest{
    bookId: number;
    quantity: number;
}