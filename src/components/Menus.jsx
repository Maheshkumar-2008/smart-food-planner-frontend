import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function Menus() {

    const [menus, setMenus] = useState([]);

    const [name, setName] = useState("");
    const [meal, setMeal] = useState("Breakfast");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // =====================================
    // LOAD MENUS
    // =====================================

    const loadMenus = async () => {

        try {

            setError("");

            const response = await fetch(
                `${API}/api/menus`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load menus"
                );
            }

            setMenus(data.menus || []);

        } catch (error) {

            setError(error.message);

        }
    };


    // =====================================
    // LOAD WHEN PAGE OPENS
    // =====================================

    useEffect(() => {

        loadMenus();

    }, []);


    // =====================================
    // CREATE / UPDATE MENU
    // =====================================

    const handleSubmit = async (event) => {

        event.preventDefault();

        setMessage("");
        setError("");

        if (!name.trim()) {

            setError("Menu name is required.");

            return;
        }


        try {

            setLoading(true);

            const body = {
                name: name.trim(),
                meal: meal
            };


            let response;


            // =====================================
            // UPDATE
            // =====================================

            if (editingId) {

                response = await fetch(
                    `${API}/api/menus/${editingId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify(body)
                    }
                );

            }

            // =====================================
            // CREATE
            // =====================================

            else {

                response = await fetch(
                    `${API}/api/menus`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify(body)
                    }
                );

            }


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Operation failed"
                );

            }


            setMessage(
                editingId
                    ? "Menu updated successfully!"
                    : "Menu created successfully!"
            );


            // Clear form

            setName("");

            setMeal("Breakfast");

            setEditingId(null);


            // Reload menus

            await loadMenus();


        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // EDIT MENU
    // =====================================

    const handleEdit = (menu) => {

        setEditingId(menu.id);

        setName(menu.name);

        setMeal(menu.meal);

        setMessage("");

        setError("");

    };


    // =====================================
    // CANCEL EDIT
    // =====================================

    const cancelEdit = () => {

        setEditingId(null);

        setName("");

        setMeal("Breakfast");

        setMessage("");

        setError("");

    };


    // =====================================
    // DELETE MENU
    // =====================================

    const handleDelete = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this menu?"
            );

        if (!confirmed) {
            return;
        }


        try {

            setMessage("");

            setError("");

            const response = await fetch(
                `${API}/api/menus/${id}`,
                {
                    method: "DELETE"
                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to delete menu"
                );

            }


            setMessage(
                "Menu deleted successfully!"
            );


            await loadMenus();


        } catch (error) {

            setError(error.message);

        }

    };


    return (

        <div>

            {/* =====================================
                PAGE TITLE
            ===================================== */}

            <h1>🍽️ Menus</h1>

            <p>
                Manage your food menus.
            </p>


            {/* =====================================
                MESSAGES
            ===================================== */}

            {message && (

                <div
                    style={{
                        padding: "12px",
                        marginBottom: "15px",
                        backgroundColor: "#d4edda",
                        color: "#155724",
                        borderRadius: "6px"
                    }}
                >

                    {message}

                </div>

            )}


            {error && (

                <div
                    style={{
                        padding: "12px",
                        marginBottom: "15px",
                        backgroundColor: "#f8d7da",
                        color: "#721c24",
                        borderRadius: "6px"
                    }}
                >

                    {error}

                </div>

            )}


            {/* =====================================
                MENU FORM
            ===================================== */}

            <div
                style={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "20px",
                    marginBottom: "25px"
                }}
            >

                <h2>
                    {editingId
                        ? "✏️ Edit Menu"
                        : "➕ Add Menu"}
                </h2>


                <form onSubmit={handleSubmit}>

                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >

                        <label>
                            <strong>
                                Menu Name
                            </strong>
                        </label>

                        <br />

                        <input
                            type="text"
                            placeholder="Example: South Indian Lunch"
                            value={name}
                            onChange={(event) =>
                                setName(
                                    event.target.value
                                )
                            }
                            style={{
                                width: "100%",
                                maxWidth: "500px",
                                padding: "10px",
                                marginTop: "5px"
                            }}
                        />

                    </div>


                    <div
                        style={{
                            marginBottom: "15px"
                        }}
                    >

                        <label>
                            <strong>
                                Meal Type
                            </strong>
                        </label>

                        <br />

                        <select
                            value={meal}
                            onChange={(event) =>
                                setMeal(
                                    event.target.value
                                )
                            }
                            style={{
                                padding: "10px",
                                marginTop: "5px"
                            }}
                        >

                            <option value="Breakfast">
                                Breakfast
                            </option>

                            <option value="Lunch">
                                Lunch
                            </option>

                            <option value="Snacks">
                                Snacks
                            </option>

                            <option value="Dinner">
                                Dinner
                            </option>

                        </select>

                    </div>


                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "10px 18px",
                            marginRight: "10px",
                            cursor: "pointer"
                        }}
                    >

                        {loading
                            ? "Saving..."
                            : editingId
                                ? "Update Menu"
                                : "Add Menu"}

                    </button>


                    {editingId && (

                        <button
                            type="button"
                            onClick={cancelEdit}
                            style={{
                                padding: "10px 18px",
                                cursor: "pointer"
                            }}
                        >

                            Cancel

                        </button>

                    )}

                </form>

            </div>


            {/* =====================================
                MENU LIST
            ===================================== */}

            <div>

                <h2>
                    📋 Menu List
                </h2>


                {menus.length === 0 ? (

                    <p>
                        No menus found.
                    </p>

                ) : (

                    <table
                        style={{
                            width: "100%",
                            borderCollapse:
                                "collapse"
                        }}
                    >

                        <thead>

                            <tr>

                                <th
                                    style={thStyle}
                                >
                                    ID
                                </th>

                                <th
                                    style={thStyle}
                                >
                                    Menu Name
                                </th>

                                <th
                                    style={thStyle}
                                >
                                    Meal
                                </th>

                                <th
                                    style={thStyle}
                                >
                                    Created
                                </th>

                                <th
                                    style={thStyle}
                                >
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {menus.map((menu) => (

                                <tr key={menu.id}>

                                    <td
                                        style={tdStyle}
                                    >
                                        {menu.id}
                                    </td>

                                    <td
                                        style={tdStyle}
                                    >
                                        {menu.name}
                                    </td>

                                    <td
                                        style={tdStyle}
                                    >
                                        {menu.meal}
                                    </td>

                                    <td
                                        style={tdStyle}
                                    >
                                        {menu.created_at
                                            ? new Date(
                                                menu.created_at
                                            ).toLocaleString()
                                            : "-"}
                                    </td>

                                    <td
                                        style={tdStyle}
                                    >

                                        <button
                                            onClick={() =>
                                                handleEdit(
                                                    menu
                                                )
                                            }
                                            style={{
                                                marginRight:
                                                    "8px",
                                                padding:
                                                    "7px 12px",
                                                cursor:
                                                    "pointer"
                                            }}
                                        >
                                            ✏️ Edit
                                        </button>


                                        <button
                                            onClick={() =>
                                                handleDelete(
                                                    menu.id
                                                )
                                            }
                                            style={{
                                                padding:
                                                    "7px 12px",
                                                cursor:
                                                    "pointer"
                                            }}
                                        >
                                            🗑️ Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

        </div>

    );

}


// =====================================
// TABLE STYLES
// =====================================

const thStyle = {

    border: "1px solid #ddd",

    padding: "12px",

    textAlign: "left",

    backgroundColor: "#f5f5f5"

};


const tdStyle = {

    border: "1px solid #ddd",

    padding: "12px"

};


export default Menus;