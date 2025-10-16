export default function ItemCard({ item }){
    return(
        <div className="item-card">
            <h3 className="item-title">{item.title}</h3>
            <img className="item-img" href={item.image} />
            <p className="item-description">{item.description}</p>
            <p className="item-date">{item.createdAt}</p>
        </div>
    )
}