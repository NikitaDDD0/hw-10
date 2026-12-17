const createElement = React.createElement;

const books = [
    { title: "Quiet Bloom", image: "./book-1.png", oldPrice: "$34.00", price: "$24.00" },
    { title: "Sea of Light", image: "./book-2.png", oldPrice: "$20.00", price: "$17.00" },
    { title: "Golden Silence", image: "./book-3.png", oldPrice: "$23.00", price: "$12.00" },
    { title: "House of Ferns", image: "./book-4.png", oldPrice: "$25.00", price: "$19.00" },
    { title: "Soft Horizon", image: "./book-5.png", oldPrice: "$25.00", price: "$20.00" },
    { title: "Morning Glass", image: "./book-6.png", oldPrice: "$10.00", price: "$7.00" }
];

function Logo() {
    return createElement("div", { className: "logo" },
        createElement("img", { src: "./logo.png", alt: "Book Store" })
    );
}

function Menu() {
    return createElement("div", { className: "menu" },
        createElement("span", null, "Home"),
        createElement("span", null, "About"),
        createElement("span", null, "Contact"),
        createElement("span", null, "Page 1"),
        createElement("span", null, "Page 2"),
        createElement("span", null, "Store")
    );
}

function Header() {
    return createElement("header", null,
        createElement("div", { className: "container header-row" },
            createElement(Logo),
            createElement(Menu),
            createElement("div", { className: "cart", "aria-label": "Cart is empty" }, "🛒 ", "0")
        )
    );
}

function ActionLabel({ text }) {
    return createElement("div", { className: "button" }, text);
}

function Hero() {
    return createElement("div", { className: "container hero" },
        createElement("div", { className: "hero-text" },
            createElement("p", null, "Over 4000 Amazon Reviews"),
            createElement("h1", null, "Best", createElement("br"), "selling", createElement("br"), "book"),
            createElement("p", null, "Our bookstore is a welcoming place for readers, writers, and curious minds."),
            createElement(ActionLabel, { text: "View more" })
        ),
        createElement("img", {
            src: "./two-new-books-wrappers-4.jpg",
            alt: "Everything Inside You book covers"
        })
    );
}

function BookCard({ book }) {
    return createElement("div", { className: "book-card" },
        createElement("img", { src: book.image, alt: book.title }),
        createElement("h3", null, book.title),
        createElement("div", { className: "price" },
            createElement("del", null, book.oldPrice),
            createElement("strong", null, book.price)
        ),
        createElement(ActionLabel, { text: "Add to cart" })
    );
}

function BookCollection() {
    const cards = [];

    for (const book of books) {
        cards.push(createElement(BookCard, { key: book.title, book: book }));
    }

    return createElement("div", { className: "collection" },
        createElement("div", { className: "container" },
            createElement("p", null, "Book Collection"),
            createElement("h2", null, "My Books"),
            createElement("div", { className: "book-grid" }, cards)
        )
    );
}

function FeaturedBooks() {
    return createElement("div", { className: "container book-feature" },
        createElement("div", null,
            createElement("h2", null, "Featured Books for Thoughtful Living"),
            createElement("p", null, "Discover a collection of books about personal growth, creativity, nature and everyday life. Botanical illustrations give the books a quiet, simple style."),
            createElement("h3", null, "The Quiet Season"),
            createElement("strong", null, "By Maya Ellison")
        ),
        createElement("img", { src: "./book-7.png", alt: "Simple Grace and other featured books" })
    );
}

function HoldStill() {
    return createElement("div", { className: "container book-feature" },
        createElement("img", { src: "./book-8.png", alt: "Simple Moments and Wild Heart books" }),
        createElement("div", null,
            createElement("h2", null, "Hold Still"),
            createElement("strong", null, "By Jonah Reeves"),
            createElement("p", null, "Through short essays and personal observations, Hold Still invites readers to pause and pay more attention to daily life."),
            createElement("p", null,
                createElement("strong", null, "Genre: "), "Essays & Reflections",
                createElement("br"),
                createElement("strong", null, "Price: "), "$26.00"
            )
        )
    );
}

function FooterInfo({ title, text }) {
    return createElement("div", { className: "footer-info" },
        createElement("h3", null, title),
        createElement("p", null, text)
    );
}

function Footer() {
    return createElement("footer", null,
        createElement(Logo),
        createElement("div", { className: "container footer-row" },
            createElement(FooterInfo, { title: "Address", text: "Leaf & Letter Books\n148 Willow Street\nPortland, OR 97205" }),
            createElement(FooterInfo, { title: "Opening Hours", text: "Monday–Friday: 9 AM–7 PM\nSaturday: 10 AM–6 PM\nSunday: 11 AM–5 PM" }),
            createElement(FooterInfo, { title: "Contact", text: "Phone: +1 503 555 0148\nEmail: hello@leafandletterbooks.com" }),
            createElement(FooterInfo, { title: "Send Us a Message", text: "Ask us about a book, a book-club order or an upcoming event." })
        )
    );
}

function App() {
    return createElement(React.Fragment, null,
        createElement(Header),
        createElement("main", null,
            createElement(Hero),
            createElement(BookCollection),
            createElement(FeaturedBooks),
            createElement(HoldStill)
        ),
        createElement(Footer)
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(createElement(App));
