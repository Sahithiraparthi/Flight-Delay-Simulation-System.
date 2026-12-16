
# Flight Delay Simulation System

## Overview

A web-based academic project designed to simulate flight delay information through an interactive user interface using Node.js and WebSockets.

## Features

- Automatically generated flight numbers.
- Simulated flight delays ranging from 0 to 120 minutes.
- Automatic data updates every 5 seconds.
- Display of flight numbers, delay durations and timestamps.
- Dynamic updates without manual page refresh.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- WebSockets

## Data Source

The application uses randomly generated simulated flight data containing three attributes:

- Flight number
- Delay duration
- Timestamp

## Implementation Results

- Configured 12 simulated flight updates per minute.
- Generated delay values within a range of 0–120 minutes.
- Enabled continuous client-server communication using WebSockets.

## How to Run

1. Clone the repository.
2. Install Node.js.
3. Run `npm install`.
4. Run `node server.js`.
5. Open `http://localhost:3000` in your browser.

## Limitations

- Uses simulated data rather than live aviation data.
- Does not currently implement a trained machine learning model.

## Future Enhancements

- Integration with flight and weather APIs.
- Historical flight dataset analysis.
- Machine learning-based delay prediction.
- Flight search and notification features.

## Academic Project

Sreyas Institute of Engineering and Technology

Computer Science and Engineering | 2025
