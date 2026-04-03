import React, { useContext, useEffect, useState } from "react";
import { loginUserContext } from "../Context/UserLoginContext";
import { API_BASE_URL } from "../constants/api";

function CustOrders() {
  const [orders, setOrders] = useState([]);
  const { currentUser } = useContext(loginUserContext);

  useEffect(() => {
    if (!currentUser || !currentUser.email) {
      console.error("❌ No admin email found. Please log in.");
      return;
    }

    const fetchOrders = async () => {
      try {
        console.log("Fetching orders for:", currentUser.email);
        const response = await fetch(`${API_BASE_URL}/admin-Api/admin/${currentUser.email}`);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (data.user && data.user.orders) {
          setOrders(data.user.orders);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.error("Error fetching orders:", error.message);
      }
    };

    fetchOrders();
  }, [currentUser]);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🛒 Customer Orders</h2>

      {orders.length === 0 ? (
        <p className="text-center text-muted">No orders found.</p>
      ) : (
        <div className="row g-4">
          {orders.map((order) => (
            <div key={order._id} className="col-12 col-sm-6 col-md-4">
              <div className="card h-100 shadow-sm border-0 rounded">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-primary">
                    {order.wearType.toUpperCase()}
                  </h5>
                  <p className="mb-1">
                    <strong>Email:</strong> {order.userEmail}
                  </p>
                  <p className="mb-1">
                    <strong>Brand ID:</strong> {order.brandId}
                  </p>
                  <p className="mb-1">
                    <strong>Total Cost:</strong> ${order.totalCost.toFixed(2)}
                  </p>
                  <p className="mb-1">
                    <strong>Address:</strong> {order.address}
                  </p>

                  {/* Button placed at bottom to maintain uniform height */}
                  <div className="mt-auto">
                    <button className="btn btn-outline-primary w-100">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustOrders;
