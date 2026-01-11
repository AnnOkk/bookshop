const books = [
    { id: 1, top: 10, delay: 0, color: "bg-blue-900" },
    { id: 2, top: 22, delay: 0.2, color: "bg-amber-900" },
    { id: 3, top: 35, delay: 0.4, color: "bg-black" },
    { id: 4, top: 22, delay: 0.6, color: "bg-amber-800" },
    { id: 5, top: 10, delay: 0.8, color: "bg-blue-950" },
];

const FlyingBooks = () => {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {books.map(book => (
                <div
                    key={book.id}
                    className={`
            flying-book
            ${book.color}
            absolute
            w-6
            h-4
            rounded-sm
          `}
                    style={{
                        top: `${book.top}px`,
                        animationDelay: `${book.delay}s`,
                    }}
                />
            ))}
        </div>
    );
};

export default FlyingBooks;