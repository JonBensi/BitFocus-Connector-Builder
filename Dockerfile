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

VOLUME ["packages"]

ENTRYPOINT ["/bin/bash"]
