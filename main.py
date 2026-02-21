import tkinter as tk
from tkinter import messagebox
import datetime

# -------------------------
# MENU DATA
# -------------------------
menu = {
    "Coffee": {"price": 100, "stock": 50},
    "Tea": {"price": 50, "stock": 50},
    "Sandwich": {"price": 150, "stock": 20},
    "Burger": {"price": 200, "stock": 30},
    "Cake": {"price": 120, "stock": 15}
}

TAX_RATE = 0.05
DISCOUNT_THRESHOLD = 500
DISCOUNT_RATE = 0.1

order = {}

# -------------------------
# FUNCTIONS
# -------------------------
def add_item(item):
    if menu[item]["stock"] <= 0:
        messagebox.showwarning("Out of Stock", f"{item} is out of stock!")
        return
    qty = int(qty_entries[item].get())
    if qty <= 0:
        messagebox.showwarning("Invalid Quantity", "Quantity must be > 0")
        return
    if qty > menu[item]["stock"]:
        messagebox.showwarning("Stock Limit", f"Only {menu[item]['stock']} available!")
        return
    if item in order:
        order[item] += qty
    else:
        order[item] = qty
    menu[item]["stock"] -= qty
    update_order_display()

def update_order_display():
    order_display.delete(1.0, tk.END)
    total = 0
    for item, qty in order.items():
        price = menu[item]["price"] * qty
        order_display.insert(tk.END, f"{item} x {qty} = Rs {price}\n")
        total += price
    discount = DISCOUNT_RATE * total if total >= DISCOUNT_THRESHOLD else 0
    tax = (total - discount) * TAX_RATE
    grand_total = total - discount + tax
    order_display.insert(tk.END, f"\nSubtotal: Rs {total}\n")
    order_display.insert(tk.END, f"Discount: Rs {discount}\n")
    order_display.insert(tk.END, f"Tax: Rs {tax}\n")
    order_display.insert(tk.END, f"Total: Rs {grand_total}\n")

def generate_receipt():
    if not order:
        messagebox.showinfo("No Order", "No items ordered yet!")
        return
    receipt_text = "------ Python Cafe Receipt ------\n"
    receipt_text += f"Date/Time: {datetime.datetime.now()}\n\n"
    total = 0
    for item, qty in order.items():
        price = menu[item]["price"] * qty
        receipt_text += f"{item} x {qty} = Rs {price}\n"
        total += price
    discount = DISCOUNT_RATE * total if total >= DISCOUNT_THRESHOLD else 0
    tax = (total - discount) * TAX_RATE
    grand_total = total - discount + tax
    receipt_text += f"\nSubtotal: Rs {total}\n"
    receipt_text += f"Discount: Rs {discount}\n"
    receipt_text += f"Tax: Rs {tax}\n"
    receipt_text += f"Total: Rs {grand_total}\n"
    receipt_text += "-------------------------------\n"
    
    # Display receipt
    messagebox.showinfo("Receipt", receipt_text)

def reset_order():
    global order
    for item in order.keys():
        menu[item]["stock"] += order[item]
    order = {}
    update_order_display()
    for entry in qty_entries.values():
        entry.delete(0, tk.END)
        entry.insert(0, "1")

# -------------------------
# GUI SETUP
# -------------------------
root = tk.Tk()
root.title("Python Cafe Management System")

# Menu Frame
menu_frame = tk.Frame(root)
menu_frame.pack(side=tk.LEFT, padx=10, pady=10)

tk.Label(menu_frame, text="Cafe Menu", font=("Arial", 16)).pack()

qty_entries = {}
for item, details in menu.items():
    frame = tk.Frame(menu_frame)
    frame.pack(pady=5)
    tk.Label(frame, text=f"{item} (Rs {details['price']})").pack(side=tk.LEFT)
    qty_entry = tk.Entry(frame, width=5)
    qty_entry.pack(side=tk.LEFT, padx=5)
    qty_entry.insert(0, "1")
    qty_entries[item] = qty_entry
    tk.Button(frame, text="Add", command=lambda i=item: add_item(i)).pack(side=tk.LEFT, padx=5)

# Order Display Frame
order_frame = tk.Frame(root)
order_frame.pack(side=tk.RIGHT, padx=10, pady=10)

tk.Label(order_frame, text="Order Summary", font=("Arial", 16)).pack()
order_display = tk.Text(order_frame, width=40, height=20)
order_display.pack()

# Buttons
buttons_frame = tk.Frame(order_frame)
buttons_frame.pack(pady=10)
tk.Button(buttons_frame, text="Generate Receipt", command=generate_receipt).pack(side=tk.LEFT, padx=5)
tk.Button(buttons_frame, text="Reset Order", command=reset_order).pack(side=tk.LEFT, padx=5)
tk.Button(buttons_frame, text="Exit", command=root.quit).pack(side=tk.LEFT, padx=5)

root.mainloop()