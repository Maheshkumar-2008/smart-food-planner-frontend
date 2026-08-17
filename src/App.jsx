import { useState } from "react";

import Dashboard from "./components/Dashboard";
import FoodCalculator from "./components/FoodCalculator";
import Menus from "./components/Menus";
import Inventory from "./components/Inventory";
import MealSchedule from "./components/MealSchedule";
import FoodPlanHistory from "./components/FoodPlanHistory";


function App() {

    const [page, setPage] = useState("dashboard");


    // =====================================================
    // PAGE RENDER
    // =====================================================

    const renderPage = () => {

        // -----------------------------
        // DASHBOARD
        // -----------------------------

        if (page === "dashboard") {

            return (
                <Dashboard
                    setPage={setPage}
                />
            );

        }


        // -----------------------------
        // FOOD CALCULATOR
        // -----------------------------

        if (page === "calculator") {

            return (
                <FoodCalculator />
            );

        }


        // -----------------------------
        // MENUS
        // -----------------------------

        if (page === "menus") {

            return (
                <Menus />
            );

        }


        // -----------------------------
        // INVENTORY
        // -----------------------------

        if (page === "inventory") {

            return (
                <Inventory />
            );

        }


        // -----------------------------
        // MEAL SCHEDULE
        // -----------------------------

        if (page === "schedule") {

            return (
                <MealSchedule />
            );

        }


        // -----------------------------
        // FOOD PLAN HISTORY
        // -----------------------------

        if (page === "history") {

            return (
                <FoodPlanHistory />
            );

        }


        // -----------------------------
        // DEFAULT
        // -----------------------------

        return (
            <Dashboard
                setPage={setPage}
            />
        );
    };


    // =====================================================
    // MAIN UI
    // =====================================================

    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                fontFamily:
                    "Arial, sans-serif",
                backgroundColor:
                    "#ffffff"
            }}
        >


            {/* =================================================
                SIDEBAR
            ================================================= */}

            <aside
                style={{
                    width: "220px",
                    minWidth: "220px",
                    padding: "20px",
                    borderRight:
                        "1px solid #ddd",
                    backgroundColor:
                        "#f8f9fa",
                    boxSizing:
                        "border-box"
                }}
            >


                {/* -----------------------------
                    LOGO / TITLE
                ----------------------------- */}

                <h2
                    style={{
                        marginTop: "0",
                        marginBottom: "15px"
                    }}
                >
                    🍱 Smart Food
                </h2>


                <hr
                    style={{
                        border: "none",
                        borderTop:
                            "1px solid #ddd",
                        marginBottom:
                            "20px"
                    }}
                />


                {/* =================================================
                    DASHBOARD BUTTON
                ================================================= */}

                <button
                    style={getButtonStyle(
                        page === "dashboard"
                    )}
                    onClick={() =>
                        setPage("dashboard")
                    }
                >
                    🏠 Dashboard
                </button>


                {/* =================================================
                    FOOD CALCULATOR
                ================================================= */}

                <button
                    style={getButtonStyle(
                        page === "calculator"
                    )}
                    onClick={() =>
                        setPage("calculator")
                    }
                >
                    🧮 Food Calculator
                </button>


                {/* =================================================
                    MENUS
                ================================================= */}

                <button
                    style={getButtonStyle(
                        page === "menus"
                    )}
                    onClick={() =>
                        setPage("menus")
                    }
                >
                    🍽️ Menus
                </button>


                {/* =================================================
                    INVENTORY
                ================================================= */}

                <button
                    style={getButtonStyle(
                        page === "inventory"
                    )}
                    onClick={() =>
                        setPage("inventory")
                    }
                >
                    📦 Inventory
                </button>


                {/* =================================================
                    MEAL SCHEDULE
                ================================================= */}

                <button
                    style={getButtonStyle(
                        page === "schedule"
                    )}
                    onClick={() =>
                        setPage("schedule")
                    }
                >
                    📅 Meal Schedule
                </button>


                {/* =================================================
                    FOOD PLAN HISTORY
                ================================================= */}

                <button
                    style={getButtonStyle(
                        page === "history"
                    )}
                    onClick={() =>
                        setPage("history")
                    }
                >
                    📋 Food Plan History
                </button>


                {/* =================================================
                    SIDEBAR FOOTER
                ================================================= */}

                <div
                    style={{
                        marginTop: "30px",
                        paddingTop: "15px",
                        borderTop:
                            "1px solid #ddd",
                        fontSize: "12px",
                        color: "#777",
                        textAlign: "center"
                    }}
                >
                    Smart Food Planner
                    <br />
                    v1.0
                </div>

            </aside>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main
                style={{
                    flex: "1",
                    padding: "30px",
                    backgroundColor:
                        "#ffffff",
                    minWidth: "0",
                    boxSizing:
                        "border-box"
                }}
            >

                {renderPage()}

            </main>

        </div>
    );
}


// =====================================================
// SIDEBAR BUTTON STYLE
// =====================================================

const getButtonStyle = (active) => ({

    width: "100%",

    padding: "12px",

    marginBottom: "12px",

    cursor: "pointer",

    textAlign: "left",

    border: active
        ? "1px solid #007bff"
        : "1px solid #ddd",

    borderRadius: "6px",

    backgroundColor: active
        ? "#e7f1ff"
        : "#ffffff",

    color: active
        ? "#007bff"
        : "#333333",

    fontSize: "15px",

    fontWeight: active
        ? "bold"
        : "normal",

    transition:
        "all 0.2s ease"

});


export default App;