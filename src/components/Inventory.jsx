import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function Inventory() {
    const [items, setItems] = useState([]);

    const [itemName, setItemName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [unit, setUnit] = useState("kg");
    const [minimumStock, setMinimumStock] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // ==============================
    // LOAD INVENTORY
    // ==============================

    const loadInventory = async () => {
        try {
            setError("");

            const response = await fetch(
                `${API}/api/inventory`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load inventory"
                );
            }

            setItems(data.inventory || []);

        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    };

    useEffect(() => {
        loadInventory();
    }, []);

    // ==============================
    // ADD / UPDATE
    // ==============================

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setMessage("");

        if (!itemName.trim()) {
            setError("Item name is required.");
            return;
        }

        if (quantity === "" || Number(quantity) < 0) {
            setError("Enter a valid quantity.");
            return;
        }

        if (
            minimumStock === "" ||
            Number(minimumStock) < 0
        ) {
            setError("Enter a valid minimum stock.");
            return;
        }

        try {
            setLoading(true);

            const body = {
                item_name: itemName.trim(),
                quantity: Number(quantity),
                unit: unit,
                minimum_stock: Number(minimumStock)
            };

            let response;

            if (editingId) {
                response = await fetch(
                    `${API}/api/inventory/${editingId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(body)
                    }
                );
            } else {
                response = await fetch(
                    `${API}/api/inventory`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(body)
                    }
                );
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Operation failed"
                );
            }

            setMessage(
                editingId
                    ? "Inventory updated successfully!"
                    : "Inventory item added successfully!"
            );

            clearForm();

            await loadInventory();

        } catch (error) {
            console.error(error);
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    // ==============================
    // EDIT
    // ==============================

    const handleEdit = (item) => {
        setEditingId(item.id);

        setItemName(item.item_name);
        setQuantity(item.quantity);
        setUnit(item.unit);
        setMinimumStock(item.minimum_stock);

        setError("");
        setMessage("");
    };

    // ==============================
    // DELETE
    // ==============================

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this inventory item?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            setError("");
            setMessage("");

            const response = await fetch(
                `${API}/api/inventory/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete item"
                );
            }

            setMessage(
                "Inventory item deleted successfully!"
            );

            await loadInventory();

        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    };

    // ==============================
    // CLEAR FORM
    // ==============================

    const clearForm = () => {
        setEditingId(null);
        setItemName("");
        setQuantity("");
        setUnit("kg");
        setMinimumStock("");
    };

    // ==============================
    // LOW STOCK
    // ==============================

    const isLowStock = (item) => {
        return Number(item.quantity) <=
            Number(item.minimum_stock);
    };

    return (
        <div>

            <h1>📦 Inventory</h1>

            <p>
                Manage your available food ingredients.
            </p>

            {/* MESSAGE */}

            {message && (
                <div style={successStyle}>
                    {message}
                </div>
            )}

            {error && (
                <div style={errorStyle}>
                    {error}
                </div>
            )}

            {/* FORM */}

            <div style={formCardStyle}>

                <h2>
                    {editingId
                        ? "✏️ Edit Inventory"
                        : "➕ Add Inventory"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <label>
                        <strong>Item Name</strong>
                    </label>

                    <input
                        type="text"
                        placeholder="Example: Rice"
                        value={itemName}
                        onChange={(e) =>
                            setItemName(e.target.value)
                        }
                        style={inputStyle}
                    />

                    <label>
                        <strong>Quantity</strong>
                    </label>

                    <input
                        type="number"
                        step="0.001"
                        min="0"
                        placeholder="Example: 100"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(e.target.value)
                        }
                        style={inputStyle}
                    />

                    <label>
                        <strong>Unit</strong>
                    </label>

                    <select
                        value={unit}
                        onChange={(e) =>
                            setUnit(e.target.value)
                        }
                        style={inputStyle}
                    >
                        <option value="kg">kg</option>
                        <option value="liter">
                            liter
                        </option>
                        <option value="pieces">
                            pieces
                        </option>
                    </select>

                    <label>
                        <strong>Minimum Stock</strong>
                    </label>

                    <input
                        type="number"
                        step="0.001"
                        min="0"
                        placeholder="Example: 20"
                        value={minimumStock}
                        onChange={(e) =>
                            setMinimumStock(e.target.value)
                        }
                        style={inputStyle}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        style={buttonStyle}
                    >
                        {loading
                            ? "Saving..."
                            : editingId
                                ? "Update Inventory"
                                : "Add Inventory"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                clearForm();
                                setError("");
                                setMessage("");
                            }}
                            style={cancelButtonStyle}
                        >
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            {/* INVENTORY TABLE */}

            <h2>📋 Inventory List</h2>

            {items.length === 0 ? (
                <p>No inventory items found.</p>
            ) : (
                <table style={tableStyle}>

                    <thead>

                        <tr>

                            <th style={thStyle}>
                                ID
                            </th>

                            <th style={thStyle}>
                                Item
                            </th>

                            <th style={thStyle}>
                                Quantity
                            </th>

                            <th style={thStyle}>
                                Unit
                            </th>

                            <th style={thStyle}>
                                Minimum Stock
                            </th>

                            <th style={thStyle}>
                                Status
                            </th>

                            <th style={thStyle}>
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {items.map((item) => (

                            <tr key={item.id}>

                                <td style={tdStyle}>
                                    {item.id}
                                </td>

                                <td style={tdStyle}>
                                    {item.item_name}
                                </td>

                                <td style={tdStyle}>
                                    {item.quantity}
                                </td>

                                <td style={tdStyle}>
                                    {item.unit}
                                </td>

                                <td style={tdStyle}>
                                    {item.minimum_stock}
                                </td>

                                <td style={tdStyle}>

                                    {isLowStock(item) ? (
                                        <span style={lowStockStyle}>
                                            ⚠️ Low Stock
                                        </span>
                                    ) : (
                                        <span style={goodStockStyle}>
                                            ✅ Available
                                        </span>
                                    )}

                                </td>

                                <td style={tdStyle}>

                                    <button
                                        onClick={() =>
                                            handleEdit(item)
                                        }
                                        style={{
                                            marginRight: "8px",
                                            padding: "7px 12px"
                                        }}
                                    >
                                        ✏️ Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(item.id)
                                        }
                                        style={{
                                            padding: "7px 12px"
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
    );
}


// ==============================
// STYLES
// ==============================

const formCardStyle = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "30px",
    maxWidth: "600px"
};

const inputStyle = {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "10px",
    marginTop: "5px",
    marginBottom: "15px"
};

const buttonStyle = {
    padding: "10px 18px",
    cursor: "pointer",
    marginRight: "10px"
};

const cancelButtonStyle = {
    padding: "10px 18px",
    cursor: "pointer"
};

const tableStyle = {
    width: "100%",
    borderCollapse: "collapse"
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

const successStyle = {
    padding: "12px",
    marginBottom: "15px",
    backgroundColor: "#d4edda",
    color: "#155724",
    borderRadius: "6px"
};

const errorStyle = {
    padding: "12px",
    marginBottom: "15px",
    backgroundColor: "#f8d7da",
    color: "#721c24",
    borderRadius: "6px"
};

const lowStockStyle = {
    color: "#dc3545",
    fontWeight: "bold"
};

const goodStockStyle = {
    color: "#198754",
    fontWeight: "bold"
};

export default Inventory;