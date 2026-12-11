FROM node:24-alpine
WORKDIR /tradingeconomics
COPY Examples .
RUN npm install --save tradingeconomics


# Build
# docker build -t tradingeconomics/nodejs:latest  .

# Run
# docker run --rm -it --init --name te-nodejs -e apikey='YOUR_API_KEY:YOUR_API_SECRET' tradingeconomics/nodejs:latest sh

# Inside the container
# ls
# node Calendar/events.js
# node Indicators/historical.js
# node Markets/marketForecast.js

# Push the image into DockerHub
# docker push tradingeconomics/nodejs:latest

 