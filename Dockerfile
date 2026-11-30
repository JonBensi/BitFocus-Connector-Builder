FROM homebrew/brew:latest

WORKDIR /app

RUN brew install fnm
RUN brew install corepack

COPY setup.sh /app/setup.sh
COPY build.sh /app/build.sh


USER root
RUN chmod 775 setup.sh
RUN chmod 775 build.sh

USER linuxbrew
RUN bash setup.sh

RUN mkdir git-repos
RUN mkdir packages

COPY src /app/src

# VOLUME ["packages:packages"]

# ENTRYPOINT ["/bin/bash"]
ENTRYPOINT ["node", "src/main.js"]


#  docker build -t bitfocus-connector-builder .
#  docker run -it --mount type=bind,src=$(pwd)/packages-src/,dst=/app/packages-src --mount type=bind,src=$(pwd)/packages/,dst=/app/packages bitfocus-connector-builder:latest
#  docker run -it --mount type=bind,src=$(pwd)/packages-src/,dst=/app/packages-src bitfocus-connector-builder:latest
