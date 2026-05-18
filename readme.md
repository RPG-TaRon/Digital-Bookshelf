Why is it beneficial to separate your routes, models, and database connection into different directories?
    Separating routes, models, and database connections into different directories keeps the project organized, easier to maintain, and makes debugging simpler as the application grows.


What is the difference between PUT and PATCH HTTP methods, and which one does your PUT /:id endpoint more closely resemble?
    PUT is meant to replace an entire resource while PATCH updates only specific fields, but this PUT /:id route behaves more like PATCH because it only updates the fields provided in req.body.


In the DELETE route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?
    After a successful DELETE request, it is good practice to send a simple success message or a 204 No Content response so the client knows the deletion succeeded without sending unnecessary data back.