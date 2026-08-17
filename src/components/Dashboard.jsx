import { useEffect, useState } from "react";
import API from "../api";

function Dashboard({ setPage }) {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await fetch(
                `${API}/api/dashboard`
            );

            if (!response.ok) {

                throw new Error(
                    `Server returned ${response.status}`
                );

            }

            const result = await response.json();

            console.log(
                "Dashboard response:",
                result
            );

            if (!result.success) {

                throw new Error(
                    result.message ||
                    "Failed to load dashboard"
                );

            }

            setData(result);

        } catch (err) {

            console.error(
                "Dashboard error:",
                err
            );

            setError(
                err.message ||
                "Failed to fetch"
            );

        } finally {

            setLoading(false);

        }
    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div>

                <h1>
                    🏠 Dashboard
                </h1>

                <div
                    style={loadingStyle}
                >
                    Loading dashboard...
                </div>

            </div>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error) {

        return (

            <div>

                <h1>
                    🏠 Dashboard
                </h1>

                <div
                    style={errorStyle}
                >

                    <h2>
                        ❌ Failed to load dashboard
                    </h2>

                    <p>
                        {error}
                    </p>

                    <button
                        onClick={loadDashboard}
                        style={retryButtonStyle}
                    >
                        🔄 Retry
                    </button>

                </div>

            </div>

        );

    }


    // =====================================================
    // SAFETY CHECK
    // =====================================================

    if (!data || !data.summary) {

        return (

            <div>

                <h1>
                    🏠 Dashboard
                </h1>

                <p>
                    No dashboard data available.
                </p>

                <button
                    onClick={loadDashboard}
                    style={retryButtonStyle}
                >
                    🔄 Retry
                </button>

            </div>

        );

    }


    // =====================================================
    // DASHBOARD
    // =====================================================

    return (

        <div>

            {/* =================================================
                HEADER
            ================================================= */}

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "30px"
                }}
            >

                <div>

                    <h1
                        style={{
                            marginBottom: "8px"
                        }}
                    >
                        🏠 Dashboard
                    </h1>

                    <p
                        style={{
                            color: "#666",
                            margin: 0
                        }}
                    >
                        Welcome to Smart Food Planner
                    </p>

                </div>


                <button
                    onClick={loadDashboard}
                    style={refreshButtonStyle}
                >
                    🔄 Refresh
                </button>

            </div>


            {/* =================================================
                SUMMARY CARDS
            ================================================= */}

            <div
                style={cardsContainer}
            >


                {/* FOOD PLANS */}

                <div
                    style={cardStyle}
                    onClick={() =>
                        setPage &&
                        setPage("history")
                    }
                >

                    <div
                        style={iconStyle}
                    >
                        🍱
                    </div>

                    <div>

                        <p
                            style={cardTitleStyle}
                        >
                            Food Plans
                        </p>

                        <h2
                            style={cardNumberStyle}
                        >
                            {
                                data.summary.foodPlans
                            }
                        </h2>

                    </div>

                </div>


                {/* MENUS */}

                <div
                    style={cardStyle}
                    onClick={() =>
                        setPage &&
                        setPage("menus")
                    }
                >

                    <div
                        style={iconStyle}
                    >
                        🍽️
                    </div>

                    <div>

                        <p
                            style={cardTitleStyle}
                        >
                            Menus
                        </p>

                        <h2
                            style={cardNumberStyle}
                        >
                            {
                                data.summary.menus
                            }
                        </h2>

                    </div>

                </div>


                {/* INVENTORY */}

                <div
                    style={cardStyle}
                    onClick={() =>
                        setPage &&
                        setPage("inventory")
                    }
                >

                    <div
                        style={iconStyle}
                    >
                        📦
                    </div>

                    <div>

                        <p
                            style={cardTitleStyle}
                        >
                            Inventory
                        </p>

                        <h2
                            style={cardNumberStyle}
                        >
                            {
                                data.summary.inventory
                            }
                        </h2>

                    </div>

                </div>


                {/* LOW STOCK */}

                <div
                    style={{
                        ...cardStyle,

                        border:
                            data.summary.lowStock > 0
                                ? "1px solid #dc3545"
                                : "1px solid #ddd"
                    }}

                    onClick={() =>
                        setPage &&
                        setPage("inventory")
                    }
                >

                    <div
                        style={iconStyle}
                    >
                        ⚠️
                    </div>

                    <div>

                        <p
                            style={cardTitleStyle}
                        >
                            Low Stock
                        </p>

                        <h2
                            style={{
                                ...cardNumberStyle,

                                color:
                                    data.summary.lowStock > 0
                                        ? "#dc3545"
                                        : "#198754"
                            }}
                        >
                            {
                                data.summary.lowStock
                            }
                        </h2>

                    </div>

                </div>

            </div>


            {/* =================================================
                LOW STOCK SECTION
            ================================================= */}

            <div
                style={sectionStyle}
            >

                <h2>
                    ⚠️ Low Stock Items
                </h2>


                {
                    data.lowStockItems &&
                    data.lowStockItems.length > 0
                        ? (

                            <div
                                style={{
                                    overflowX:
                                        "auto"
                                }}
                            >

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
                                                Item
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Quantity
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Minimum Stock
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Unit
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Status
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {
                                            data.lowStockItems.map(
                                                (item) => (

                                                    <tr
                                                        key={
                                                            item.id
                                                        }
                                                    >

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                item.item_name
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                item.quantity
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                item.minimum_stock
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                item.unit
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >

                                                            <span
                                                                style={
                                                                    lowStockBadge
                                                                }
                                                            >
                                                                ⚠️ Low Stock
                                                            </span>

                                                        </td>

                                                    </tr>

                                                )
                                            )
                                        }

                                    </tbody>

                                </table>

                            </div>

                        )
                        : (

                            <div
                                style={
                                    successBoxStyle
                                }
                            >
                                ✅ No low-stock items.
                            </div>

                        )
                }

            </div>


            {/* =================================================
                TODAY'S SCHEDULES
            ================================================= */}

            <div
                style={sectionStyle}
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
                        📅 Today's Meal Schedules
                    </h2>

                    <button
                        onClick={() =>
                            setPage &&
                            setPage("schedule")
                        }
                        style={
                            smallButtonStyle
                        }
                    >
                        View Schedule
                    </button>

                </div>


                {
                    data.todaySchedules &&
                    data.todaySchedules.length > 0
                        ? (

                            <div
                                style={{
                                    overflowX:
                                        "auto"
                                }}
                            >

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
                                                Meal
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Time
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Menu
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                People
                                            </th>

                                            <th
                                                style={
                                                    thStyle
                                                }
                                            >
                                                Status
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {
                                            data.todaySchedules.map(
                                                (schedule) => (

                                                    <tr
                                                        key={
                                                            schedule.id
                                                        }
                                                    >

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                schedule.meal_type ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                schedule.meal_time ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                schedule.menu_name ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                schedule.number_of_people ||
                                                                "-"
                                                            }
                                                        </td>

                                                        <td
                                                            style={
                                                                tdStyle
                                                            }
                                                        >
                                                            {
                                                                schedule.status ||
                                                                "-"
                                                            }
                                                        </td>

                                                    </tr>

                                                )
                                            )
                                        }

                                    </tbody>

                                </table>

                            </div>

                        )
                        : (

                            <div
                                style={
                                    emptyBoxStyle
                                }
                            >
                                📅 No meal schedules
                                for today.
                            </div>

                        )
                }

            </div>


            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <div
                style={sectionStyle}
            >

                <h2>
                    ⚡ Quick Actions
                </h2>


                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        flexWrap: "wrap",
                        marginTop: "15px"
                    }}
                >

                    <button
                        onClick={() =>
                            setPage &&
                            setPage("calculator")
                        }
                        style={
                            actionButtonStyle
                        }
                    >
                        🧮 Food Calculator
                    </button>


                    <button
                        onClick={() =>
                            setPage &&
                            setPage("menus")
                        }
                        style={
                            actionButtonStyle
                        }
                    >
                        🍽️ Manage Menus
                    </button>


                    <button
                        onClick={() =>
                            setPage &&
                            setPage("inventory")
                        }
                        style={
                            actionButtonStyle
                        }
                    >
                        📦 Manage Inventory
                    </button>


                    <button
                        onClick={() =>
                            setPage &&
                            setPage("schedule")
                        }
                        style={
                            actionButtonStyle
                        }
                    >
                        📅 Create Schedule
                    </button>

                </div>

            </div>

        </div>
    );
}


// =====================================================
// STYLES
// =====================================================

const cardsContainer = {

    display: "grid",

    gridTemplateColumns:
        "repeat(4, minmax(180px, 1fr))",

    gap: "20px"

};


const cardStyle = {

    padding: "22px",

    border:
        "1px solid #ddd",

    borderRadius: "10px",

    backgroundColor: "#ffffff",

    display: "flex",

    alignItems: "center",

    gap: "18px",

    cursor: "pointer",

    boxShadow:
        "0 2px 6px rgba(0,0,0,0.05)",

    transition:
        "transform 0.2s ease"

};


const iconStyle = {

    fontSize: "34px"

};


const cardTitleStyle = {

    margin: "0 0 5px 0",

    color: "#666",

    fontSize: "14px"

};


const cardNumberStyle = {

    margin: 0,

    fontSize: "28px",

    color: "#222"

};


const sectionStyle = {

    marginTop: "35px",

    padding: "20px",

    border:
        "1px solid #ddd",

    borderRadius: "10px",

    backgroundColor: "#ffffff"

};


const tableStyle = {

    width: "100%",

    borderCollapse:
        "collapse",

    marginTop: "15px"

};


const thStyle = {

    border:
        "1px solid #ddd",

    padding: "12px",

    backgroundColor:
        "#f5f5f5",

    textAlign: "left"

};


const tdStyle = {

    border:
        "1px solid #ddd",

    padding: "12px"

};


const loadingStyle = {

    marginTop: "20px",

    padding: "20px",

    backgroundColor:
        "#f8f9fa",

    borderRadius: "8px",

    color: "#555"

};


const errorStyle = {

    marginTop: "20px",

    padding: "20px",

    backgroundColor:
        "#f8d7da",

    color: "#721c24",

    border:
        "1px solid #f5c6cb",

    borderRadius: "8px"

};


const successBoxStyle = {

    marginTop: "15px",

    padding: "18px",

    backgroundColor:
        "#d4edda",

    color: "#155724",

    border:
        "1px solid #c3e6cb",

    borderRadius: "8px"

};


const emptyBoxStyle = {

    marginTop: "15px",

    padding: "18px",

    backgroundColor:
        "#f8f9fa",

    color: "#666",

    border:
        "1px solid #ddd",

    borderRadius: "8px"

};


const lowStockBadge = {

    display: "inline-block",

    padding: "5px 10px",

    backgroundColor:
        "#f8d7da",

    color: "#721c24",

    borderRadius: "15px",

    fontSize: "13px"

};


const retryButtonStyle = {

    padding: "10px 16px",

    border: "none",

    borderRadius: "6px",

    backgroundColor:
        "#007bff",

    color: "#ffffff",

    cursor: "pointer",

    marginTop: "10px"

};


const refreshButtonStyle = {

    padding: "10px 16px",

    border:
        "1px solid #ddd",

    borderRadius: "6px",

    backgroundColor:
        "#ffffff",

    color: "#333",

    cursor: "pointer"

};


const smallButtonStyle = {

    padding: "8px 12px",

    border:
        "1px solid #007bff",

    borderRadius: "6px",

    backgroundColor:
        "#ffffff",

    color: "#007bff",

    cursor: "pointer"

};


const actionButtonStyle = {

    padding: "12px 16px",

    border: "1px solid #ddd",

    borderRadius: "6px",

    backgroundColor:
        "#f8f9fa",

    cursor: "pointer",

    fontSize: "14px"

};


export default Dashboard;