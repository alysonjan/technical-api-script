const axios = require("axios");
const { transformData } = require("./utils/transformer");

const API_URL = "https://jsonplaceholder.typicode.com/users";

async function runScript() {
  try {
    const response = await axios.get(API_URL);

    if (response.status !== 200) {
      throw new Error(`API Error: Received status code ${response.status}`);
    }

    const responseData = response.data;

    if (!Array.isArray(responseData) || responseData.length === 0) {
      console.warn(
        "Fetched data is empty or not in expected array format. Using empty list for transformation."
      );
    }

    const normalizedData = transformData(responseData);

    const outputObject = normalizedData.length > 0 ? normalizedData[0] : {};

    console.log(JSON.stringify(outputObject, null, 2));
  } catch (error) {
    const errorOutput = {
      status: "error",
      message:
        error.message ||
        "An unknown error occurred during API call or processing.",
      details: axios.isAxiosError(error)
        ? `Axios Code: ${error.code} | HTTP Status: ${
            error.response?.status || "N/A"
          }`
        : null,
    };

    console.error(
      "FATAL ERROR: Script terminated due to an unrecoverable error."
    );
    console.log(JSON.stringify(errorOutput, null, 2));

    // Exit with a non-zero code to indicate failure
    process.exit(1);
  }
}

runScript();
