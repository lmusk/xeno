ARG IMAGE_URI

FROM ${IMAGE_URI}

RUN apk update && \
    apk add --no-cache make gcc g++ python3 git curl

# Set working directory
WORKDIR /usr/app

# Install PM2 globally
RUN npm install --global pm2

# Copy package.json and yarn.lock before other files
# Utilise Docker cache to save re-installing dependencies if unchanged
COPY ./package.json ./
COPY ./yarn.lock ./

# Install dependencies
RUN yarn install

# Copy all files
COPY ./ ./

# Build app
ARG APP_ENV
RUN APP_ENV=${APP_ENV} yarn build

# Expose the listening port
EXPOSE 3000

# Change folder owner
RUN chown -R node:node .next

# Run container as non-root (unprivileged) user
# The node user is provided in the Node.js Alpine base image
USER node

# Run npm start script with PM2 when container starts
CMD pm2-runtime start npm --name "market-app" -- start -- --port 3000
