import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function Dashboard() {

    const [summary, setSummary] = useState({
        foodPlans: 0,
        menus: 0,
        inventory: 0,
        lowStock: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await fetch(
                `${API}/api/dashboard`
            );

            const data = await response.json();

            console.log("Dashboard API:", data);

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Failed to load dashboard"
                );
            }

            if (!data.success) {
                throw new Error(
                    data.message ||
                    "Failed to load dashboard"
                );
            }

            /*
             * Backend may return:
             *
             * summary: {
             *   foodPlans: 1,
             *   menus: 4,
             *   inventory: 12,
             *   lowStock: 0
             * }
             */

            setSummary({
                foodPlans:
                    Number(data.summary?.foodPlans || 0),

                menus:
                    Number(data.summary?.menus || 0),

                inventory:
                    Number(data.summary?.inventory || 0),

                lowStock:
                    Number(data.summary?.lowStock || 0)
            });

        } catch (error) {

            console.error(
                "Dashboard error:",
                error
            );

            setError(
                error.message ||
                "Failed to load dashboard"
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        loadDashboard();

    }, []);


    if (loading) {

        return (
            <div>
                <h1>🏠 Dashboard</h1>
                <p>Loading dashboard...</p>
            </div>
        );

    }


    if (error) {

        return (
            <div>

                <h1>🏠 Dashboard</h1>

                <div
                    style={{
                        padding: "20px",
                        backgroundColor: "#f8d7da",
                        color: "#721c24",
                        borderRadius: "8px",
                        marginBottom: "20px"
                    }}
                >

                    <strong>
                        Failed to load dashboard
                    </strong>

                    <p>
                        {error}
                    </p>

                </div>

                <button
                    onClick={loadDashboard}
                    style={{
                        padding: "10px 20px",
                        cursor: "pointer"
                    }}
                >
                    🔄 Try Again
                </button>

            </div>
        );

    }


    return (

        <div>

            <h1>🏠 Smart Food Planner</h1>

            <p>
                Welcome to your Smart Food Planner Dashboard.
            </p>


            {/* ================================
                DASHBOARD CARDS
            ================================= */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "20px",
                    marginTop: "30px"
                }}
            >

                {/* FOOD PLANS */}

                <div style={cardStyle}>

                    <div style={iconStyle}>
                        🍱
                    </div>

                    <h3>
                        Food Plans
                    </h3>

                    <p style={numberStyle}>
                        {summary.foodPlans}
                    </p>

                </div>


                {/* MENUS */}

                <div style={cardStyle}>

                    <div style={iconStyle}>
                        🍽️
                    </div>

                    <h3>
                        Menus
                    </h3>

                    <p style={numberStyle}>
                        {summary.menus}
                    </p>

                </div>


                {/* INVENTORY */}

                <div style={cardStyle}>

                    <div style={iconStyle}>
                        📦
                    </div>

                    <h3>
                        Inventory Items
                    </h3>

                    <p style={numberStyle}>
                        {summary.inventory}
                    </p>

                </div>


                {/* LOW STOCK */}

                <div
                    style={{
                        ...cardStyle,
                        border:
                            summary.lowStock > 0
                                ? "2px solid #dc3545"
                                : "1px solid #ddd"
                    }}
                >

                    <div style={iconStyle}>
                        {summary.lowStock > 0
                            ? "⚠️"
                            : "✅"}
                    </div>

                    <h3>
                        Low Stock
                    </h3>

                    <p style={numberStyle}>
                        {summary.lowStock}
                    </p>

                </div>

            </div>


            {/* ================================
                REFRESH
            ================================= */}

            <div
                style={{
                    marginTop: "30px"
                }}
            >

                <button
                    onClick={loadDashboard}
                    style={{
                        padding: "10px 20px",
                        cursor: "pointer",
                        border: "none",
                        borderRadius: "6px"
                    }}
                >
                    🔄 Refresh Dashboard
                </button>

            </div>

        </div>

    );

}


const cardStyle = {

    border: "1px solid #ddd",

    borderRadius: "10px",

    padding: "25px",

    textAlign: "center",

    backgroundColor: "#fff",

    boxShadow:
        "0 2px 8px rgba(0,0,0,0.08)"

};


const iconStyle = {

    fontSize: "35px"

};


const numberStyle = {

    fontSize: "32px",

    fontWeight: "bold",

    margin: "10px 0"

};


export default Dashboard;