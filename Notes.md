# Customer login details
Email - sb-4jtec25325190@personal.example.com
Password - 3wy}8$^D

# Paypal Application Details
Client ID - AZHk3Qs7AdHnuk7ahnnlKbtH9xr4gY41xq-VleHCXgK3vO5JUjDTxMUg-rexuZi1ThhbxIb-vhGKX5E2
Secret - EHAX23hfrboa5kdSxvGC3_6eoNRumOv7o7xk7f_vq072M2L5HK2F9X0ehg9hZxuo6YtqJqh9eYVz7ZgG

# Important Doc
https://developer.paypal.com/docs/checkout/standard/customize/authorization/

# Sequence 
1) create order on client side
/v2/checkout/orders

2) approve order on server side (postman)
/v2/checkout/orders/:order_id/authorize

3) capture order on server side (postman)
/v2/checkout/orders/:order_id/capture

4) The payer's card is charged.