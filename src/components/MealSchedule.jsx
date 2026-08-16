import { useEffect, useState } from "react";

const API = "http://127.0.0.1:3000";

function MealSchedule() {
    const [menus, setMenus] = useState([]);
    const [schedules, setSchedules] = useState([]);

    const [scheduleDate, setScheduleDate] = useState("");
    const [mealType, setMealType] = useState("Breakfast");
    const [mealTime, setMealTime] = useState("");
    const [menuId, setMenuId] = useState("");
    const [people, setPeople] = useState("");
    const [status, setStatus] = useState("Planned");

    const [editingId, setEditingId] = useState(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // =====================================
    // LOAD MENUS
    // =====================================

    const loadMenus = async () => {
        try {
            const response = await fetch(
                `${API}/api/menus`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMenus(data.menus || []);
        } catch (error) {
            setError(error.message);
        }
    };

    // =====================================
    // LOAD SCHEDULES
    // =====================================

    const loadSchedules = async () => {
        try {
            const response = await fetch(
                `${API}/api/meal-schedules`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setSchedules(data.schedules || []);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        loadMenus();
        loadSchedules();
    }, []);

    // =====================================
    // CLEAR FORM
    // =====================================

    const clearForm = () => {
        setScheduleDate("");
        setMealType("Breakfast");
        setMealTime("");
        setMenuId("");
        setPeople("");
        setStatus("Planned");
        setEditingId(null);
    };

    // =====================================
    // CREATE / UPDATE
    // =====================================

    const saveSchedule = async (e) => {
        e.preventDefault();

        setError("");

        if (
            !scheduleDate ||
            !mealTime ||
            !menuId ||
            !people
        ) {
            setError(
                "Please fill all required fields."
            );
            return;
        }

        try {
            setLoading(true);

            const body = {
                scheduleDate,
                mealType,
                mealTime,
                menuId: Number(menuId),
                people: Number(people),
                status
            };

            const url = editingId
                ? `${API}/api/meal-schedules/${editingId}`
                : `${API}/api/meal-schedules`;

            const method = editingId
                ? "PUT"
                : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify(body)
            });

            const data =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Failed to save schedule"
                );
            }

            clearForm();

            await loadSchedules();

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // =====================================
    // EDIT
    // =====================================

    const editSchedule = (schedule) => {
        setEditingId(schedule.id);

        setScheduleDate(
            schedule.schedule_date
                ? schedule.schedule_date.substring(
                    0,
                    10
                )
                : ""
        );

        setMealType(
            schedule.meal_type || "Breakfast"
        );

        setMealTime(
            schedule.meal_time
                ? schedule.meal_time.substring(
                    0,
                    5
                )
                : ""
        );

        setMenuId(
            String(schedule.menu_id)
        );

        setPeople(
            String(schedule.people)
        );

        setStatus(
            schedule.status || "Planned"
        );

        setError("");
    };

    // =====================================
    // DELETE
    // =====================================

    const deleteSchedule = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this meal schedule?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");

            const response = await fetch(
                `${API}/api/meal-schedules/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Failed to delete schedule"
                );
            }

            await loadSchedules();

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>

            <h1>📅 Meal Schedule</h1>

            {error && (
                <p
                    style={{
                        color: "red",
                        fontWeight: "bold"
                    }}
                >
                    Error: {error}
                </p>
            )}

            {/* =================================
                FORM
            ================================= */}

            <div
                style={{
                    border: "1px solid #ddd",
                    padding: "20px",
                    marginBottom: "30px",
                    borderRadius: "10px"
                }}
            >

                <h2>
                    {editingId
                        ? "✏️ Edit Meal Schedule"
                        : "➕ Create Meal Schedule"}
                </h2>

                <form onSubmit={saveSchedule}>

                    {/* DATE */}

                    <label>
                        Date
                    </label>

                    <br />

                    <input
                        type="date"
                        value={scheduleDate}
                        onChange={(e) =>
                            setScheduleDate(
                                e.target.value
                            )
                        }
                    />

                    <br />
                    <br />

                    {/* MEAL TYPE */}

                    <label>
                        Meal Type
                    </label>

                    <br />

                    <select
                        value={mealType}
                        onChange={(e) =>
                            setMealType(
                                e.target.value
                            )
                        }
                    >

                        <option>
                            Breakfast
                        </option>

                        <option>
                            Lunch
                        </option>

                        <option>
                            Snacks
                        </option>

                        <option>
                            Dinner
                        </option>

                    </select>

                    <br />
                    <br />

                    {/* TIME */}

                    <label>
                        Meal Time
                    </label>

                    <br />

                    <input
                        type="time"
                        value={mealTime}
                        onChange={(e) =>
                            setMealTime(
                                e.target.value
                            )
                        }
                    />

                    <br />
                    <br />

                    {/* MENU */}

                    <label>
                        Menu
                    </label>

                    <br />

                    <select
                        value={menuId}
                        onChange={(e) =>
                            setMenuId(
                                e.target.value
                            )
                        }
                    >

                        <option value="">
                            -- Select Menu --
                        </option>

                        {menus.map((menu) => (
                            <option
                                key={menu.id}
                                value={menu.id}
                            >
                                {menu.name} -{" "}
                                {menu.meal}
                            </option>
                        ))}

                    </select>

                    <br />
                    <br />

                    {/* PEOPLE */}

                    <label>
                        Number of People
                    </label>

                    <br />

                    <input
                        type="number"
                        min="1"
                        value={people}
                        onChange={(e) =>
                            setPeople(
                                e.target.value
                            )
                        }
                    />

                    <br />
                    <br />

                    {/* STATUS */}

                    <label>
                        Status
                    </label>

                    <br />

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(
                                e.target.value
                            )
                        }
                    >

                        <option value="Planned">
                            Planned
                        </option>

                        <option value="Preparing">
                            Preparing
                        </option>

                        <option value="Completed">
                            Completed
                        </option>

                        <option value="Cancelled">
                            Cancelled
                        </option>

                    </select>

                    <br />
                    <br />

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading
                            ? "Saving..."
                            : editingId
                            ? "Update Schedule"
                            : "Create Schedule"}
                    </button>

                    {editingId && (
                        <>
                            {" "}

                            <button
                                type="button"
                                onClick={clearForm}
                            >
                                Cancel
                            </button>
                        </>
                    )}

                </form>

            </div>

            {/* =================================
                SCHEDULE LIST
            ================================= */}

            <h2>Scheduled Meals</h2>

            {schedules.length === 0 ? (

                <p>
                    No meal schedules found.
                </p>

            ) : (

                <table
                    border="1"
                    cellPadding="10"
                    style={{
                        width: "100%",
                        borderCollapse:
                            "collapse"
                    }}
                >

                    <thead>

                        <tr>
                            <th>Date</th>
                            <th>Meal</th>
                            <th>Time</th>
                            <th>Menu</th>
                            <th>People</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {schedules.map(
                            (schedule) => (

                                <tr
                                    key={
                                        schedule.id
                                    }
                                >

                                    <td>
                                        {
                                            schedule.schedule_date
                                        }
                                    </td>

                                    <td>
                                        {
                                            schedule.meal_type
                                        }
                                    </td>

                                    <td>
                                        {
                                            schedule.meal_time
                                        }
                                    </td>

                                    <td>
                                        {
                                            schedule.menu_name
                                        }
                                    </td>

                                    <td>
                                        {
                                            schedule.people
                                        }
                                    </td>

                                    <td>
                                        {
                                            schedule.status
                                        }
                                    </td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                editSchedule(
                                                    schedule
                                                )
                                            }
                                        >
                                            ✏️ Edit
                                        </button>

                                        {" "}

                                        <button
                                            onClick={() =>
                                                deleteSchedule(
                                                    schedule.id
                                                )
                                            }
                                        >
                                            🗑️ Delete
                                        </button>

                                    </td>

                                </tr>

                            )
                        )}

                    </tbody>

                </table>

            )}

        </div>
    );
}

export default MealSchedule;