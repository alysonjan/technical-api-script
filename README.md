Description : This project is a simple Node.js tool that fetches user data, cleans it up (normalization), and prints one structured user record.

<!-- ===================================================================================================== -->

How to Use It

-This solution uses Docker for easy setup.

- Build and Run

These commands build the tool and run the main script to get the final JSON output.

1. Build the Tool:

   - docker build -t api-script .

2. Run the Tool (See Output):

   - docker run api-script

(The container will print the clean JSON and shut down.)

Check the Tests (Verification)

3. To check if the cleanup logic (transformation) works correctly, you can run the unit tests inside the container:

- docker run --rm api-script npm test

(This runs Jest and shows the test pass/fail report.)

<!-- ===================================================================================================== -->

Production Thinking

1. How would you handle API rate limits if this were a high-throughput production system?

- I would set limits on how many requests can be made within a short time so the API doesn’t get overloaded. I’d use a fast storage tool like Redis to track these requests across all servers. If the limit is reached, the extra requests would be delayed or safely rejected with a message telling the client to try again later.
