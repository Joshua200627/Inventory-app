// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js');
    });
}

// Offline/Online detection
window.addEventListener('offline', () => document.getElementById('offline-tag').style.display = 'block');
window.addEventListener('online', () => document.getElementById('offline-tag').style.display = 'none');

let inventory = JSON.parse(localStorage.getItem('store_inventory')) || [];

function renderInventory() {
    const body = document.getElementById('inventory-body');
    body.innerHTML = '';

    if (inventory.length === 0) {
        body.innerHTML = '<tr><td colspan="3" style="text-align:center; padding: 20px; color: #94a3b8;">No items found.</td></tr>';
        return;
    }

    inventory.forEach((item, index) => {
        body.innerHTML += `
            <tr>
                <td style="font-weight: 500;">${item.name}</td>
                <td>₱${parseFloat(item.price).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                <td style="text-align: right;">
                    <button class="del-btn" onclick="deleteItem(${index})">Remove</button>
                </td>
            </tr>
        `;
    });
}

function addProduct() {
    const name = document.getElementById('p-name').value.trim();
    const price = parseFloat(document.getElementById('p-price').value);

    if (name && !isNaN(price)) {
        inventory.push({ name, price });
        localStorage.setItem('store_inventory', JSON.stringify(inventory));
        renderInventory();
        
        // Clear inputs
        document.getElementById('p-name').value = '';
        document.getElementById('p-price').value = '';
    } else {
        alert("Please fill in both fields correctly.");
    }
}

function deleteItem(index) {
    if(confirm("Are you sure you want to remove this item?")) {
        inventory.splice(index, 1);
        localStorage.setItem('store_inventory', JSON.stringify(inventory));
        renderInventory();
    }
}

renderInventory();