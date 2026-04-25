// Mock data for Brothers Shop orders
const recentOrders = [
    { customer: "Alex Rivera", product: "Classic White T-Shirt", amount: "$25.00", status: "Delivered" },
    { customer: "Sarah Chen", product: "Chronograph Watch", amount: "$150.00", status: "Processing" },
    { customer: "Jordan Smith", product: "Oxford Button-Down", amount: "$45.00", status: "Shipped" },
    { customer: "Taylor Reed", product: "Leather Belt (Accessory)", amount: "$30.00", status: "Pending" }
];

const renderOrders = () => {
    const tableBody = document.getElementById('order-table-body');
    
    tableBody.innerHTML = recentOrders.map(order => `
        <tr class="border-b border-gray-50 hover:bg-gray-50 transition">
            <td class="p-4 font-medium">${order.customer}</td>
            <td class="p-4 text-gray-600">${order.product}</td>
            <td class="p-4 font-semibold">${order.amount}</td>
            <td class="p-4">
                <span class="px-2 py-1 rounded-full text-xs font-bold 
                    ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                      order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' : 
                      'bg-blue-100 text-blue-700'}">
                    ${order.status}
                </span>
            </td>
        </tr>
    `).join('');
};

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', () => {
    console.log("Brothers Shop Dashboard Initialized");
    renderOrders();
});