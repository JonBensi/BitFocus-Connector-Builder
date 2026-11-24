#! /bin/bash

eval "$(fnm env --use-on-cd --shell bash)"

fnm install 26;
fnm use 26;
fnm default 26;

corepack enable;
