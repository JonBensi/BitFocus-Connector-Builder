#! /bin/bash

# Look for text "Writing compressed package output to shure-wireless-2.3.1.tgz"


cd packages/companion-module-shure-wireless

yarn install;
yarn companion-module-build;


cd /app
