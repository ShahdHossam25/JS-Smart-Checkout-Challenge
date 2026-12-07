function generateReceipt() {
    //Get customer name
    let name = document.getElementById("customerName").value;
    name = name.trim().toLowerCase();
    let customerName = name.charAt(0).toUpperCase() + name.slice(1);

    //Convert input values from strings to numbers
    let price = +document.getElementById("price").value;
    let quantity = +document.getElementById("quantity").value;

    let tier = document.getElementById("tier").value;

    let payment = document.getElementById("payment").value.toLowerCase();

    let promoInput = document.getElementById("promoCode").value.trim().toUpperCase();
    let promoCode = promoInput ?? "NONE";

    let notesInput = document.getElementById("notes").value.trim();
    let notes = notesInput ?? "No delivery notes";

    //Validate inputs
    if (customerName === "") {
        alert("Please enter your name!");
        return;
    }

    if (Number.isNaN(price) || price <= 0) {
        alert("Please enter a valid positive price!");
        return;
    }

    if (Number.isNaN(quantity) ||
        !Number.isInteger(quantity) ||
        quantity < 1) {

        alert("Quantity must be a positive number!");
        return;
    }

    //Generate random order ID
    let randomNumber = Math.trunc(Math.random() * 9000) + 1000;
    let orderID = "ORD-" + randomNumber;
    let orderNumber = orderID.slice(4);

    //Calculate subtotal
    let subtotal = 0;
    subtotal += price * quantity;

    //Calculate promo discount
    let discount = 0;
    let freeShippingPromo = false;
    let discountName = "NONE";

    switch (promoCode) {
        case "MEGA10":
            discount = subtotal * 0.10;
            discountName = "MEGA10";
            break;

        case "VIP25":
            if (tier === "VIP") {
                discount = subtotal * 0.25;
                discountName = "VIP25";
            } else {
                alert("VIP25 is only available for VIP customers!");
            }
            break;

        case "FREESHIP":
            freeShippingPromo = true;
            discountName = "FREESHIP";
            break;

        default:
            discountName = "NONE";
    }

    //Payment method handling
    let cashback = 0;
    switch (payment) {
        case "cash":
            discount += subtotal * 0.01;
            break;

        case "card":
            //No extra for card payment
            break;

        case "wallet":
            cashback = subtotal * 0.02;
            break;

        default:
            alert("Invalid payment method!");
            return;
    }

    //Make sure discount does not exceed subtotal
    discount = Math.max(0, Math.min(discount, subtotal));

    //Calculate amount after discount
    let afterDiscount = subtotal;
    afterDiscount -= discount;

    // Calculate VAT
    let vat = afterDiscount * 0.14;

    // Calculate shipping
    let shipping = 50;
    if (subtotal >= 1000) {
        shipping = 0;
    } else if (freeShippingPromo) {
        shipping = 0;
    }
    let shippingText = shipping === 0 ? "FREE" : shipping.toFixed(2) + " EGP";

    //Calculate final total
    let finalTotal = afterDiscount;
    finalTotal += vat;
    finalTotal += shipping;
    finalTotal -= cashback;

    //Prevent negative total
    finalTotal = Math.max(0, finalTotal);

    //Calculate loyalty points
    let points = Math.floor(finalTotal / 10);

    //Format values
    let discountDisplay = -discount;
    let cashbackDisplay = cashback;

    //Payment display
    let paymentDisplay = payment.toUpperCase();

    //Receipt divider
    let divider = "=".repeat(30);
    let smallDivider = "-".repeat(30);

    // Create receipt
    let receipt = `
        ${divider}
                DEVSUMMIT STORE
        ${divider}
        Order ID  : ORD-${orderNumber}
        Customer  : ${customerName}
        Tier      : ${tier}
        Payment   : ${paymentDisplay}
        ${smallDivider}
        Subtotal  : ${subtotal.toFixed(2)} EGP
        Discount  : ${discountDisplay.toFixed(2)} EGP (${discountName})
        VAT (14%) : +${vat.toFixed(2)} EGP
        Shipping  : ${shippingText}
        Cashback  : -${cashbackDisplay.toFixed(2)} EGP
        ${smallDivider}
        TOTAL     : ${finalTotal.toFixed(2)} EGP
        Points    : +${points} pts
        Notes     : ${notes}
        ${divider}
    `;

    //Display receipt on the page
    document.getElementById("receipt").textContent = receipt;

    //Console output
    console.log(receipt);
}
