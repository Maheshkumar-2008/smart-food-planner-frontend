import { useState } from "react";

import Dashboard from "./components/Dashboard";
import FoodCalculator from "./components/FoodCalculator";
import Menus from "./components/Menus";
import Inventory from "./components/Inventory";
import MealSchedule from "./components/MealSchedule";

function App() {

    const [page, setPage] = useState("dashboard");

    const renderPage = () => {

        if (page === "dashboard") {
            return (
                <Dashboard
                    setPage={setPage}
                />
            );
        }

        if (page === "calculator") {
            return <FoodCalculator />;
        }

        if (page === "menus") {
            return <Menus />;
        }

        if (page === "inventory") {
            return <Inventory />;
        }

        if (page === "schedule") {
            return <MealSchedule />;
        }

        return (
            <Dashboard
                setPage={setPage}
            />
        );
    };

    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                fontFamily: "Arial, sans-serif"
            }}
        >

            {/* =================================
                SIDEBAR
            ================================= */}

            <aside
                style={{
                    width: "220px",
                    padding: "20px",
                    borderRight: "1px solid #ddd",
                    backgroundColor: "#f8f9fa"
                }}
            >

                <h2>
                    🍱 Smart Food
                </h2>

                <hr />

                <button
                    style={buttonStyle}
                    onClick={() =>
                        setPage("dashboard")
                    }
                >
                    🏠 Dashboard
                </button>

                <button
                    style={buttonStyle}
                    onClick={() =>
                        setPage("calculator")
                    }
                >
                    🧮 Food Calculator
                </button>

                <button
                    style={buttonStyle}
                    onClick={() =>
                        setPage("menus")
                    }
                >
                    🍽️ Menus
                </button>

                <button
                    style={buttonStyle}
                    onClick={() =>
                        setPage("inventory")
                    }
                >
                    📦 Inventory
                </button>

                <button
                    style={buttonStyle}
                    onClick={() =>
                        setPage("schedule")
                    }
                >
                    📅 Meal Schedule
                </button>

            </aside>

            {/* =================================
                MAIN CONTENT
            ================================= */}

            <main
                style={{
                    flex: 1,
                    padding: "30px",
                    backgroundColor: "#ffffff"
                }}
            >

                {renderPage()}

            </main>

        </div>
    );
}

// =====================================
// BUTTON STYLE
// =====================================

const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    cursor: "pointer",
    textAlign: "left",
    border: "1px solid #ddd",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    fontSize: "15px"
};

export default App;