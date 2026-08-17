import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function FoodPlanHistory() {

    const [plans, setPlans] = useState([]);

    const [selectedPlan, setSelectedPlan] = useState(null);

    const [loading, setLoading] = useState(true);

    const [detailsLoading, setDetailsLoading] =
        useState(false);

    const [error, setError] = useState("");


    // =====================================================
    // LOAD FOOD PLANS
    // =====================================================

    useEffect(() => {

        loadPlans();

    }, []);


    const loadPlans = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await fetch(
                `${API}/api/food-plans`
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(
                    data.message ||
                    "Failed to load food plans"
                );
            }

            setPlans(data.plans || []);

        } catch (error) {

            console.error(
                "Food plan history error:",
                error
            );

            setError(error.message);

        } finally {

            setLoading(false);
        }
    };


    // =====================================================
    // VIEW INGREDIENTS
    // =====================================================

    const viewIngredients = async (id) => {

        try {

            setDetailsLoading(true);

            setError("");

            const response = await fetch(
                `${API}/api/food-plans/${id}`
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(
                    data.message ||
                    "Failed to load food plan"
                );
            }

            setSelectedPlan(
                data.foodPlan
            );

        } catch (error) {

            console.error(
                "Food plan details error:",
                error
            );

            setError(error.message);

        } finally {

            setDetailsLoading(false);
        }
    };


    // =====================================================
    // CLOSE DETAILS
    // =====================================================

    const closeDetails = () => {

        setSelectedPlan(null);

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (
            <div>

                <h1>
                    📋 Food Plan History
                </h1>

                <p>
                    Loading food plans...
                </p>

            </div>
        );
    }


    // =====================================================
    // MAIN UI
    // =====================================================

    return (

        <div>

            <h1>
                📋 Food Plan History
            </h1>

            <p>
                View all previously saved food plans.
            </p>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div
                    style={errorStyle}
                >
                    ❌ {error}
                </div>

            )}


            {/* =================================================
                NO PLANS
            ================================================= */}

            {plans.length === 0 ? (

                <div
                    style={emptyStyle}
                >

                    <h3>
                        No food plans found.
                    </h3>

                    <p>
                        Create a food plan from
                        the Food Calculator.
                    </p>

                </div>

            ) : (


                /* =================================================
                   FOOD PLAN TABLE
                ================================================= */

                <table
                    style={tableStyle}
                >

                    <thead>

                        <tr>

                            <th style={thStyle}>
                                ID
                            </th>

                            <th style={thStyle}>
                                Date
                            </th>

                            <th style={thStyle}>
                                Meal
                            </th>

                            <th style={thStyle}>
                                Menu
                            </th>

                            <th style={thStyle}>
                                People
                            </th>

                            <th style={thStyle}>
                                Buffer
                            </th>

                            <th style={thStyle}>
                                Effective People
                            </th>

                            <th style={thStyle}>
                                Action
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {plans.map(
                            plan => (

                                <tr
                                    key={plan.id}
                                >

                                    <td
                                        style={tdStyle}
                                    >
                                        {plan.id}
                                    </td>


                                    <td
                                        style={tdStyle}
                                    >
                                        {formatDate(
                                            plan.plan_date
                                        )}
                                    </td>


                                    <td
                                        style={tdStyle}
                                    >
                                        {plan.meal}
                                    </td>


                                    <td
                                        style={tdStyle}
                                    >
                                        {plan.menu}
                                    </td>


                                    <td
                                        style={{
                                            ...tdStyle,
                                            textAlign:
                                                "center"
                                        }}
                                    >
                                        {plan.people}
                                    </td>


                                    <td
                                        style={{
                                            ...tdStyle,
                                            textAlign:
                                                "center"
                                        }}
                                    >
                                        {plan.safety_buffer}%
                                    </td>


                                    <td
                                        style={{
                                            ...tdStyle,
                                            textAlign:
                                                "center"
                                        }}
                                    >
                                        {plan.effective_people}
                                    </td>


                                    <td
                                        style={tdStyle}
                                    >

                                        <button
                                            onClick={() =>
                                                viewIngredients(
                                                    plan.id
                                                )
                                            }
                                            style={
                                                viewButtonStyle
                                            }
                                        >
                                            👁️ View Ingredients
                                        </button>

                                    </td>

                                </tr>

                            )
                        )}

                    </tbody>

                </table>

            )}


            {/* =================================================
                LOADING DETAILS
            ================================================= */}

            {detailsLoading && (

                <div
                    style={{
                        marginTop: "25px"
                    }}
                >

                    <p>
                        Loading ingredients...
                    </p>

                </div>

            )}


            {/* =================================================
                FOOD PLAN DETAILS
            ================================================= */}

            {selectedPlan && !detailsLoading && (

                <div
                    style={
                        detailsStyle
                    }
                >

                    <div
                        style={{
                            display: "flex",
                            justifyContent:
                                "space-between",
                            alignItems:
                                "center"
                        }}
                    >

                        <h2>
                            📋 Food Plan Details
                        </h2>


                        <button
                            onClick={
                                closeDetails
                            }
                            style={
                                closeButtonStyle
                            }
                        >
                            ✕ Close
                        </button>

                    </div>


                    {/* -----------------------------------------
                        PLAN INFORMATION
                    ----------------------------------------- */}

                    <div
                        style={
                            summaryStyle
                        }
                    >

                        <p>
                            <strong>
                                Food Plan ID:
                            </strong>{" "}
                            {selectedPlan.id}
                        </p>


                        <p>
                            <strong>
                                Date:
                            </strong>{" "}
                            {formatDate(
                                selectedPlan.plan_date
                            )}
                        </p>


                        <p>
                            <strong>
                                Meal:
                            </strong>{" "}
                            {selectedPlan.meal}
                        </p>


                        <p>
                            <strong>
                                Menu:
                            </strong>{" "}
                            {selectedPlan.menu}
                        </p>


                        <p>
                            <strong>
                                People:
                            </strong>{" "}
                            {selectedPlan.people}
                        </p>


                        <p>
                            <strong>
                                Safety Buffer:
                            </strong>{" "}
                            {selectedPlan.safety_buffer}%
                        </p>


                        <p>
                            <strong>
                                Effective People:
                            </strong>{" "}
                            {selectedPlan.effective_people}
                        </p>

                    </div>


                    {/* -----------------------------------------
                        INGREDIENTS
                    ----------------------------------------- */}

                    <h3>
                        🥘 Required Ingredients
                    </h3>


                    {selectedPlan.ingredients &&
                    selectedPlan.ingredients.length > 0 ? (

                        <table
                            style={tableStyle}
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

                                {selectedPlan.ingredients.map(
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

                    ) : (

                        <p>
                            No ingredients found.
                        </p>

                    )}

                </div>

            )}

        </div>
    );
}


// =====================================================
// FORMAT DATE
// =====================================================

function formatDate(date) {

    if (!date) {
        return "-";
    }

    return String(date).split("T")[0];
}


// =====================================================
// STYLES
// =====================================================

const tableStyle = {

    width: "100%",

    borderCollapse:
        "collapse",

    marginTop: "20px"

};


const thStyle = {

    border:
        "1px solid #ddd",

    padding: "12px",

    backgroundColor:
        "#f5f5f5",

    textAlign:
        "left"

};


const tdStyle = {

    border:
        "1px solid #ddd",

    padding: "12px"

};


const viewButtonStyle = {

    padding:
        "8px 12px",

    border:
        "1px solid #007bff",

    borderRadius:
        "6px",

    backgroundColor:
        "#ffffff",

    color:
        "#007bff",

    cursor:
        "pointer",

    fontSize:
        "14px"

};


const closeButtonStyle = {

    padding:
        "8px 14px",

    border:
        "none",

    borderRadius:
        "6px",

    backgroundColor:
        "#dc3545",

    color:
        "#ffffff",

    cursor:
        "pointer"

};


const detailsStyle = {

    marginTop:
        "30px",

    padding:
        "25px",

    border:
        "1px solid #ddd",

    borderRadius:
        "10px",

    backgroundColor:
        "#ffffff"

};


const summaryStyle = {

    padding:
        "15px",

    marginBottom:
        "20px",

    backgroundColor:
        "#f8f9fa",

    border:
        "1px solid #ddd",

    borderRadius:
        "8px"

};


const errorStyle = {

    padding:
        "12px",

    marginTop:
        "15px",

    marginBottom:
        "20px",

    backgroundColor:
        "#f8d7da",

    color:
        "#721c24",

    border:
        "1px solid #f5c6cb",

    borderRadius:
        "6px"

};


const emptyStyle = {

    marginTop:
        "25px",

    padding:
        "30px",

    textAlign:
        "center",

    backgroundColor:
        "#f8f9fa",

    border:
        "1px solid #ddd",

    borderRadius:
        "10px"

};


export default FoodPlanHistory;