import books from "./data/book.js";
import { BookCard } from "./components/book";
import book2 from "./data/book2.js";

function App() {
    return (
        <>
            <section>
                <h2>Янги қўшилганлар</h2>
                <div style={{ display: "flex", gap: "20px" }}>
                    {books.map((book) => (
                        <BookCard
                            key={book.id}
                            img={book.img}
                            title={book.title}
                            id={book.id}
                        />
                    ))}
                </div>
            </section>

            <section>
                <h2>Аудио китоблар</h2>
                <div style={{ display: "flex", gap: "20px" }}>
                    {book2.map((book) => (
                        <BookCard
                            key={book.id}
                            img={book.img}
                            title={book.title}
                            id={book.id}
                        />
                    ))}
                </div>
            </section>
        </>
    );
}

export default App;
