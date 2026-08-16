import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function FoodCalculator() {

    const [menus, setMenus] = useState([]);
    const [menuId, setMenuId] = useState("");
    const [people, setPeople] = useState("");
    const [safetyBuffer, setSafetyBuffer] = useState(10);

    const [ingredients, setIngredients] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // ==============================
    // LOAD MENUS
    // ==============================

    const loadMenus = async () => {

        try {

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


    useEffect(() => {

        loadMenus();

    }, []);


    // ==============================
    // CALCULATE FOOD
    // ==============================

    const calculateFood = async (event) => {

        event.preventDefault();

        setError("");
        setIngredients([]);

        if (!menuId) {

            setError("Please select a menu.");

            return;
        }

        if (!people || Number(people) <= 0) {

            setError("Please enter a valid number of people.");

            return;
        }

        try {

            setLoading(true);

            const response = await fetch(
                `${API}/api/calculator`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        menu_id: Number(menuId),
                        people: Number(people),
                        safety_buffer: Number(safetyBuffer)
                    })
                }
            );

            const data = await response.json();

            console.log("Calculator API:", data);

            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to calculate food"
                );

            }

            /*
             Backend response is expected to contain
             calculated ingredients.
            */

            setIngredients(
                data.ingredients ||
                data.foodPlan?.ingredients ||
                []
            );

        } catch (error) {

            console.error(error);

            setError(error.message);

        } finally {

            setLoading(false);

        }

    };


    return (

        <div>

            <h1>🧮 Food Calculator</h1>

            <p>
                Calculate the required food quantity
                for your selected menu.
            </p>


            {/* ==============================
                ERROR
            ============================== */}

            {error && (

                <div
                    style={{
                        padding: "12px",
                        marginBottom: "20px",
                        backgroundColor: "#f8d7da",
                        color: "#721c24",
                        borderRadius: "6px"
                    }}
                >

                    {error}

                </div>

            )}


            {/* ==============================
                CALCULATOR FORM
            ============================== */}

            <div
                style={{
                    maxWidth: "600px",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "25px",
                    marginBottom: "30px"
                }}
            >

                <h2>🍱 Calculate Food</h2>

                <form onSubmit={calculateFood}>

                    {/* MENU */}

                    <label>
                        <strong>Select Menu</strong>
                    </label>

                    <select
                        value={menuId}
                        onChange={(event) =>
                            setMenuId(event.target.value)
                        }
                        style={inputStyle}
                    >

                        <option value="">
                            -- Select Menu --
                        </option>

                        {menus.map((menu) => (

                            <option
                                key={menu.id}
                                value={menu.id}
                            >
                                {menu.name} - {menu.meal}
                            </option>

                        ))}

                    </select>


                    {/* PEOPLE */}

                    <label>
                        <strong>Number of People</strong>
                    </label>

                    <input
                        type="number"
                        min="1"
                        placeholder="Example: 100"
                        value={people}
                        onChange={(event) =>
                            setPeople(event.target.value)
                        }
                        style={inputStyle}
                    />


                    {/* SAFETY BUFFER */}

                    <label>
                        <strong>
                            Safety Buffer (%)
                        </strong>
                    </label>

                    <input
                        type="number"
                        min="0"
                        max="100"
                        value={safetyBuffer}
                        onChange={(event) =>
                            setSafetyBuffer(event.target.value)
                        }
                        style={inputStyle}
                    />


                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "12px 20px",
                            cursor: "pointer"
                        }}
                    >

                        {loading
                            ? "Calculating..."
                            : "🧮 Calculate"}

                    </button>

                </form>

            </div>


            {/* ==============================
                RESULTS
            ============================== */}

            {ingredients.length > 0 && (

                <div>

                    <h2>
                        📋 Required Ingredients
                    </h2>

                    <table
                        style={{
                            width: "100%",
                            borderCollapse: "collapse"
                        }}
                    >

                        <thead>

                            <tr>

                                <th style={thStyle}>
                                    Ingredient
                                </th>

                                <th style={thStyle}>
                                    Quantity / Person
                                </th>

                                <th style={thStyle}>
                                    Required Quantity
                                </th>

                                <th style={thStyle}>
                                    Unit
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {ingredients.map(
                                (ingredient, index) => (

                                    <tr key={index}>

                                        <td style={tdStyle}>
                                            {ingredient.name}
                                        </td>

                                        <td style={tdStyle}>
                                            {
                                                ingredient.quantity_per_person
                                            }
                                        </td>

                                        <td style={tdStyle}>
                                            {
                                                ingredient.total_quantity
                                            }
                                        </td>

                                        <td style={tdStyle}>
                                            {ingredient.unit}
                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );
}


const inputStyle = {

    display: "block",

    width: "100%",

    boxSizing: "border-box",

    padding: "10px",

    marginTop: "5px",

    marginBottom: "18px"

};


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


export default FoodCalculator;