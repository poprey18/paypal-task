paypal.Buttons({
    createOrder: function(data, actions) {
        // Define the payment details
        return actions.order.create({
            purchase_units: [{
                amount: {
                    value: '10.00'
                }
            }]
        });
    },
    onApprove: function(data, actions) {
        // Capture the funds from the authorized payment
        return actions.order.capture().then(function(details) {
            // Show a success message to the buyer
            alert('Transaction completed by ' + details.payer.name.given_name + '!');
        });
    }
}).render('#paypal-button');
