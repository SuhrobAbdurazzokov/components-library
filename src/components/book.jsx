export const BookCard = ({ img, title, id }) => {
    return (
        <div key={id}>
            <img src={img} alt={title} width="100" />
            <h3>{title}</h3>
        </div>
    );
};
