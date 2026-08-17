import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function FoodCalculator() {

    // =====================================================
    // STATES
    // =====================================================

    const [menus, setMenus] = useState([]);

    const [menuId, setMenuId] = useState("");

    const [people, setPeople] = useState("");

    const [safetyBuffer, setSafetyBuffer] = useState(10);

    const [result, setResult] = useState(null);

    const [savedPlanId, setSavedPlanId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [saving, setSaving] = useState(false);

    const [deducting, setDeducting] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");


    // =====================================================
    // LOAD MENUS
    // =====================================================

    useEffect(() => {

        loadMenus();

    }, []);


    const loadMenus = async () => {

        try {

            setError("");

            const response = await fetch(
                `${API}/api/menus`
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(
                    data.message ||
                    "Failed to load menus"
                );
            }

            setMenus(data.menus || []);

        } catch (error) {

            console.error(
                "Menu loading error:",
                error
            );

            setError(error.message);
        }
    };


    // =====================================================
    // CALCULATE FOOD
    // =====================================================

    const calculateFood = async (event) => {

        event.preventDefault();

        setError("");

        setMessage("");

        setResult(null);

        setSavedPlanId(null);


        // ---------------------------------------------
        // VALIDATION
        // ---------------------------------------------

        if (!menuId) {

            setError(
                "Please select a menu."
            );

            return;
        }


        if (
            !people ||
            Number(people) <= 0
        ) {

            setError(
                "Please enter a valid number of people."
            );

            return;
        }


        if (
            Number(safetyBuffer) < 0 ||
            Number(safetyBuffer) > 100
        ) {

            setError(
                "Safety buffer must be between 0 and 100."
            );

            return;
        }


        try {

            setLoading(true);


            // ---------------------------------------------
            // API CALL
            // ---------------------------------------------

            const response = await fetch(
                `${API}/api/calculator`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        menu_id:
                            Number(menuId),

                        people:
                            Number(people),

                        safety_buffer:
                            Number(safetyBuffer)

                    })
                }
            );


            const data =
                await response.json();


            console.log(
                "Calculator response:",
                data
            );


            if (
                !response.ok ||
                !data.success
            ) {

                throw new Error(
                    data.message ||
                    "Failed to calculate food"
                );
            }


            setResult(data);


        } catch (error) {

            console.error(
                "Calculator error:",
                error
            );

            setError(
                error.message
            );


        } finally {

            setLoading(false);
        }
    };


    // =====================================================
    // SAVE FOOD PLAN
    // =====================================================

    const saveFoodPlan = async () => {

        if (!result) {

            setError(
                "Please calculate the food first."
            );

            return;
        }


        try {

            setSaving(true);

            setError("");

            setMessage("");


            // ---------------------------------------------
            // FIND SELECTED MENU
            // ---------------------------------------------

            const selectedMenu =
                menus.find(
                    menu =>
                        Number(menu.id) ===
                        Number(menuId)
                );


            if (!selectedMenu) {

                throw new Error(
                    "Selected menu not found."
                );
            }


            // ---------------------------------------------
            // CURRENT DATE
            // ---------------------------------------------

            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];


            // ---------------------------------------------
            // SAVE REQUEST
            // ---------------------------------------------

            const response =
                await fetch(
                    `${API}/api/food-plans`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            plan_date:
                                today,

                            people:
                                Number(
                                    result.people
                                ),

                            meal:
                                selectedMenu.meal,

                            menu:
                                selectedMenu.name,

                            menu_id:
                                Number(menuId),

                            safety_buffer:
                                Number(
                                    result.safety_buffer
                                ),

                            ingredients:
                                result.ingredients

                        })
                    }
                );


            const data =
                await response.json();


            console.log(
                "Save food plan response:",
                data
            );


            if (
                !response.ok ||
                !data.success
            ) {

                throw new Error(
                    data.message ||
                    "Failed to save food plan"
                );
            }


            // ---------------------------------------------
            // STORE FOOD PLAN ID
            // ---------------------------------------------

            setSavedPlanId(
                data.foodPlanId
            );


            setMessage(
                `Food plan saved successfully! Food Plan ID: ${data.foodPlanId}`
            );


        } catch (error) {

            console.error(
                "Save food plan error:",
                error
            );

            setError(
                error.message
            );


        } finally {

            setSaving(false);
        }
    };


    // =====================================================
    // DEDUCT INVENTORY
    // =====================================================

    const deductInventory = async () => {

        if (!savedPlanId) {

            setError(
                "Please save the food plan first."
            );

            return;
        }


        try {

            setDeducting(true);

            setError("");

            setMessage("");


            // ---------------------------------------------
            // DEDUCT API
            // ---------------------------------------------

            const response =
                await fetch(
                    `${API}/api/food-plans/${savedPlanId}/deduct-inventory`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        }
                    }
                );


            const data =
                await response.json();


            console.log(
                "Inventory deduction response:",
                data
            );


            if (
                !response.ok ||
                !data.success
            ) {

                throw new Error(
                    data.message ||
                    "Failed to deduct inventory"
                );
            }


            // ---------------------------------------------
            // SUCCESS
            // ---------------------------------------------

            setMessage(
                "Inventory deducted successfully!"
            );


        } catch (error) {

            console.error(
                "Inventory deduction error:",
                error
            );

            setError(
                error.message
            );


        } finally {

            setDeducting(false);
        }
    };


    // =====================================================
    // RESET
    // =====================================================

    const resetCalculator = () => {

        setMenuId("");

        setPeople("");

        setSafetyBuffer(10);

        setResult(null);

        setSavedPlanId(null);

        setMessage("");

        setError("");
    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div>

            {/* =================================================
                TITLE
            ================================================= */}

            <h1>
                🧮 Food Calculator
            </h1>

            <p>
                Calculate the required food quantity
                for your selected menu.
            </p>


            {/* =================================================
                ERROR MESSAGE
            ================================================= */}

            {error && (

                <div
                    style={errorStyle}
                >
                    ❌ {error}
                </div>

            )}


            {/* =================================================
                SUCCESS MESSAGE
            ================================================= */}

            {message && (

                <div
                    style={successStyle}
                >
                    ✅ {message}
                </div>

            )}


            {/* =================================================
                CALCULATOR FORM
            ================================================= */}

            <div
                style={formContainerStyle}
            >

                <h2>
                    🍱 Calculate Food
                </h2>


                <form
                    onSubmit={
                        calculateFood
                    }
                >

                    {/* -----------------------------------------
                        MENU
                    ----------------------------------------- */}

                    <label>
                        <strong>
                            Menu
                        </strong>
                    </label>


                    <select
                        value={menuId}
                        onChange={
                            event =>
                                setMenuId(
                                    event.target.value
                                )
                        }
                        style={
                            inputStyle
                        }
                    >

                        <option value="">
                            -- Select Menu --
                        </option>


                        {menus.map(
                            menu => (

                                <option
                                    key={
                                        menu.id
                                    }
                                    value={
                                        menu.id
                                    }
                                >

                                    {menu.name}
                                    {" - "}
                                    {menu.meal}

                                </option>

                            )
                        )}

                    </select>


                    {/* -----------------------------------------
                        PEOPLE
                    ----------------------------------------- */}

                    <label>
                        <strong>
                            Number of People
                        </strong>
                    </label>


                    <input
                        type="number"
                        min="1"
                        value={people}
                        onChange={
                            event =>
                                setPeople(
                                    event.target.value
                                )
                        }
                        placeholder="Example: 50"
                        style={
                            inputStyle
                        }
                    />


                    {/* -----------------------------------------
                        SAFETY BUFFER
                    ----------------------------------------- */}

                    <label>
                        <strong>
                            Safety Buffer (%)
                        </strong>
                    </label>


                    <input
                        type="number"
                        min="0"
                        max="100"
                        value={
                            safetyBuffer
                        }
                        onChange={
                            event =>
                                setSafetyBuffer(
                                    event.target.value
                                )
                        }
                        style={
                            inputStyle
                        }
                    />


                    {/* -----------------------------------------
                        CALCULATE BUTTON
                    ----------------------------------------- */}

                    <button
                        type="submit"
                        disabled={loading}
                        style={
                            buttonStyle
                        }
                    >

                        {loading
                            ? "Calculating..."
                            : "🧮 Calculate"}

                    </button>

                </form>

            </div>


            {/* =================================================
                RESULT
            ================================================= */}

            {result && (

                <div
                    style={{
                        marginTop:
                            "35px"
                    }}
                >

                    <h2>
                        📋 Required Ingredients
                    </h2>


                    {/* -----------------------------------------
                        SUMMARY
                    ----------------------------------------- */}

                    <div
                        style={
                            summaryStyle
                        }
                    >

                        <p>
                            <strong>
                                Menu:
                            </strong>{" "}
                            {result.menu.name}
                        </p>


                        <p>
                            <strong>
                                Meal:
                            </strong>{" "}
                            {result.menu.meal}
                        </p>


                        <p>
                            <strong>
                                People:
                            </strong>{" "}
                            {result.people}
                        </p>


                        <p>
                            <strong>
                                Safety Buffer:
                            </strong>{" "}
                            {result.safety_buffer}%
                        </p>


                        <p>
                            <strong>
                                Effective People:
                            </strong>{" "}
                            {result.effective_people}
                        </p>

                    </div>


                    {/* =================================================
                        INGREDIENT TABLE
                    ================================================= */}

                    <table
                        style={
                            tableStyle
                        }
                    >

                        <thead>

                            <tr>

                                <th
                                    style={
                                        thStyle
                                    }
                                >
                                    Ingredient
                                </th>


                                <th
                                    style={
                                        thStyle
                                    }
                                >
                                    Quantity / Person
                                </th>


                                <th
                                    style={
                                        thStyle
                                    }
                                >
                                    Required Quantity
                                </th>


                                <th
                                    style={
                                        thStyle
                                    }
                                >
                                    Unit
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {result.ingredients.map(
                                ingredient => (

                                    <tr
                                        key={
                                            ingredient.id
                                        }
                                    >

                                        <td
                                            style={
                                                tdStyle
                                            }
                                        >
                                            {
                                                ingredient.name
                                            }
                                        </td>


                                        <td
                                            style={{
                                                ...tdStyle,
                                                textAlign:
                                                    "center"
                                            }}
                                        >

                                            {Number(
                                                ingredient.quantityPerPerson
                                            ).toFixed(3)}

                                        </td>


                                        <td
                                            style={{
                                                ...tdStyle,
                                                textAlign:
                                                    "center",
                                                fontWeight:
                                                    "bold"
                                            }}
                                        >

                                            {Number(
                                                ingredient.totalQuantity
                                            ).toFixed(3)}

                                        </td>


                                        <td
                                            style={
                                                tdStyle
                                            }
                                        >
                                            {
                                                ingredient.unit
                                            }
                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>


                    {/* =================================================
                        ACTION BUTTONS
                    ================================================= */}

                    <div
                        style={{
                            marginTop:
                                "20px"
                        }}
                    >

                        {/* SAVE */}

                        {!savedPlanId && (

                            <button
                                onClick={
                                    saveFoodPlan
                                }
                                disabled={
                                    saving
                                }
                                style={
                                    saveButtonStyle
                                }
                            >

                                {saving
                                    ? "Saving..."
                                    : "💾 Save Food Plan"}

                            </button>

                        )}


                        {/* DEDUCT */}

                        {savedPlanId && (

                            <button
                                onClick={
                                    deductInventory
                                }
                                disabled={
                                    deducting
                                }
                                style={
                                    deductButtonStyle
                                }
                            >

                                {deducting
                                    ? "Deducting..."
                                    : "📦 Deduct From Inventory"}

                            </button>

                        )}


                        {/* RESET */}

                        <button
                            onClick={
                                resetCalculator
                            }
                            style={
                                resetButtonStyle
                            }
                        >
                            🔄 New Calculation
                        </button>

                    </div>


                    {/* =================================================
                        SAVED PLAN INFO
                    ================================================= */}

                    {savedPlanId && (

                        <div
                            style={
                                savedPlanStyle
                            }
                        >

                            <strong>
                                Food Plan ID:
                            </strong>{" "}

                            {savedPlanId}

                            <br />

                            <span>
                                Food plan has been saved.
                                You can now deduct the
                                required ingredients from
                                inventory.
                            </span>

                        </div>

                    )}

                </div>

            )}

        </div>
    );
}


// =====================================================
// STYLES
// =====================================================

const formContainerStyle = {

    maxWidth: "600px",

    padding: "25px",

    border: "1px solid #ddd",

    borderRadius: "10px",

    backgroundColor: "#ffffff"

};


const inputStyle = {

    display: "block",

    width: "100%",

    boxSizing: "border-box",

    padding: "10px",

    marginTop: "6px",

    marginBottom: "18px",

    border: "1px solid #ccc",

    borderRadius: "6px",

    fontSize: "15px"

};


const buttonStyle = {

    padding: "12px 22px",

    border: "none",

    borderRadius: "6px",

    backgroundColor: "#007bff",

    color: "#ffffff",

    cursor: "pointer",

    fontSize: "15px",

    fontWeight: "bold"

};


const saveButtonStyle = {

    padding: "13px 25px",

    border: "none",

    borderRadius: "6px",

    backgroundColor: "#28a745",

    color: "#ffffff",

    cursor: "pointer",

    fontSize: "16px",

    fontWeight: "bold",

    marginRight: "10px"

};


const deductButtonStyle = {

    padding: "13px 25px",

    border: "none",

    borderRadius: "6px",

    backgroundColor: "#dc3545",

    color: "#ffffff",

    cursor: "pointer",

    fontSize: "16px",

    fontWeight: "bold",

    marginRight: "10px"

};


const resetButtonStyle = {

    padding: "13px 25px",

    border: "1px solid #ccc",

    borderRadius: "6px",

    backgroundColor: "#ffffff",

    cursor: "pointer",

    fontSize: "16px",

    fontWeight: "bold"

};


const errorStyle = {

    padding: "12px",

    marginBottom: "20px",

    backgroundColor: "#f8d7da",

    color: "#721c24",

    borderRadius: "6px",

    border: "1px solid #f5c6cb"

};


const successStyle = {

    padding: "12px",

    marginBottom: "20px",

    backgroundColor: "#d4edda",

    color: "#155724",

    borderRadius: "6px",

    border: "1px solid #c3e6cb"

};


const summaryStyle = {

    padding: "15px",

    marginBottom: "20px",

    backgroundColor: "#f8f9fa",

    border: "1px solid #ddd",

    borderRadius: "8px"

};


const tableStyle = {

    width: "100%",

    borderCollapse: "collapse",

    marginTop: "15px"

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


const savedPlanStyle = {

    marginTop: "20px",

    padding: "15px",

    backgroundColor: "#e8f5e9",

    border: "1px solid #a5d6a7",

    borderRadius: "8px",

    lineHeight: "1.8"

};


export default FoodCalculator;