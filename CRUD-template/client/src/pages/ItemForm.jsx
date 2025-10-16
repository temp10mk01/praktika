import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getItem, createItem, updateItem } from "../api/api.js";

function ItemForm() {
    const [ item, setItem ] = useState({ title: "", description: "", image: ""});
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if(id) {
            const fetchItem = async () => {
                try{ 
                    const data = await getItem(id);
                    setItem({
                        title: data.title || "",
                        description: data.description || "",
                        image: data.image || ""
                    })
                    setItem(data);
                } catch (err) {
                    console.error(err);
                }
            }
            fetchItem();
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setItem((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if(id){
                await itemUpdate(id, item);
                console.log("!!Item updated!!");
            } else {
                await createItem(item);
                console.log("!!Item created!!");
            }

            navigate("/")
        } catch (err){
            console.error(err);
        }
    };

    return(
        <div id="item-form">
            <h1>{id ? "Edit Item" : "Add Item"}</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        name="title"
                        value={item.title}
                        onChange={handleChange}
                        required
                    ></input>
                </div>

                <div>
                    <label>Description:</label>
                    <input
                        type="text"
                        name="description"
                        value={item.description}
                        onChange={handleChange}
                        required
                    ></input>
                </div>

                <div>
                    <label>ImageURL:</label>
                    <input
                        type="text"
                        name="image"
                        value={item.image}
                        onChange={handleChange}
                        required
                    ></input>
                </div>

                <button type="submit">{id ? "Update" : "Create"}</button>
            </form>
        </div>
    )
}

export default ItemForm;