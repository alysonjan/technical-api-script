FROM node:20-alpine

WORKDIR /app

# Copy package.json and package-lock.json 
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy the application source code and test files
COPY src/ ./src
COPY src/test/ ./src/test

# Set the environment variable
ENV NODE_ENV production

# Executes the 'start' script from package.json: "node src/index.js"
CMD [ "npm", "start" ]