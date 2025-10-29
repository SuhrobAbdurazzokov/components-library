export const AudioBookCard = ({ img, id, title }) => {
    return (
        <div key={id}>
            <img src={img} alt={title} />
            <h3>{title}</h3>
        </div>
    );
};
