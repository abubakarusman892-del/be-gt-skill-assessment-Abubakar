# Task 1: API Reasoning and Validation

## 1. Validation

Before creating an order I think we should check these things:

Data checks (make sure the message is correct format):

- userId should be a number and bigger than 0
- items should be a list (array) and not empty
- Each item needs productId (number > 0) and quantity (number > 0)
- No extra random fields in the request

Business checks (make sure it makes sense in real life):

- The userId must exist in our database
- All productIds must exist
- There should be enough stock for each product (quantity ≤ available stock)

## 2. Possible Errors (at least 5)

- User not found (userId does not exist)
- One or more products not found
- Not enough stock for a product
- Quantity is zero or negative
- Items list is empty
- Invalid data type (e.g. userId is text instead of number)
- Server crashed or database problem

## 3. HTTP Responses

- Successful order creation → 201 Created (because we made a new thing)
- Invalid request body → 400 Bad Request (user sent bad data)
- Product not found → 404 Not Found
- Server error → 500 Internal Server Error (something broke on our side)

Reason: 201 means "created successfully". 400 for client mistakes, 404 when something is missing, 500 when our code/server has problem.
