#! /bin/bash

docker build -t bitfocus-connector-builder .
docker run -it --mount type=bind,src=$(pwd)/packages-src/,dst=/app/packages-src --mount type=bind,src=$(pwd)/packages/,dst=/app/packages bitfocus-connector-builder:latest
