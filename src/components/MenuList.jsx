import { useEffect, useState } from "react";

const API = "http://127.0.0.1:3000";

function MenuList() {

    const [menus, setMenus] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadMenus = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await fetch(
                `${API}/api/menus`
            );

            const data =
                await response.json();

            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to load menus"
                );
            }

            setMenus(
                data.menus || []
            );

        } catch (error) {

            console.error(error);

            setError(
                error.message
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        loadMenus();

        const handleMenuUpdate = () => {
            loadMenus();
        };

        window.addEventListener(
            "menuUpdated",
            handleMenuUpdate
        );

        return () => {

            window.removeEventListener(
                "menuUpdated",
                handleMenuUpdate
            );

        };

    }, []);

    if (loading) {

        return (
            <div>
                <h2>📋 Menu List</h2>
                <p>Loading menus...</p>
            </div>
        );
    }

    return (

        <div>

            <div style={{
                display: "flex",
                justifyContent:
                    "space-between",
                alignItems: "center"
            }}>

                <h2>
                    📋 Menu List
                </h2>

                <button
                    onClick={loadMenus}
                >
                    🔄 Refresh
                </button>

            </div>

            {error && (
                <p style={{
                    color: "red"
                }}>
                    Error: {error}
                </p>
            )}

            {menus.length === 0 ? (

                <p>
                    No menus found.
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

                            <th>ID</th>

                            <th>
                                Menu Name
                            </th>

                            <th>
                                Meal
                            </th>

                            <th>
                                Created At
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {menus.map(menu => (

                            <tr
                                key={menu.id}
                            >

                                <td>
                                    {menu.id}
                                </td>

                                <td>
                                    {menu.name}
                                </td>

                                <td>
                                    {menu.meal}
                                </td>

                                <td>
                                    {menu.created_at}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    );
}

export default MenuList;