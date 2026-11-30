// let http = require('http');
// http.createServer(function (req, res) {
//   res.writeHead(200, {'Content-Type': 'text/html'});
//   res.end('Hello World!');
// }).listen(8080);
console.log("Hello World");

// import { execSync } from 'node:child_process';


const packageFolder = 'packages-src';
const builtPackageFolder = 'packages';
const fs = require('fs');
const child_process =  require("child_process");

let pkgDirs = [];

files = fs.readdirSync(packageFolder, options = {"withFileTypes":true});
files.forEach(file => {
  // will also include directory names
  // console.log(file);
  // console.log(typeof file)
  if (file.isDirectory()) {
    // console.log("Is a Dir: ", file.name);
    pkgDirs.push(file.name);
  };
});


// Find all dirs Async
// fs.readdir(packageFolder, options = {"withFileTypes":true}, (err, files) => {
//   files.forEach(file => {
//     // will also include directory names
//     // console.log(file);
//     // console.log(typeof file)
//     if (file.isDirectory()) {
//       console.log("Is a Dir: ", file.name);
//       pkgDirs.push(file.name);
//     };
//   });
// });

console.log(pkgDirs.length);
console.log("TEST");

// console.log(`cd ${packageFolder}`);
//
// output = child_process.execSync(`cd ${packageFolder}`);

// output = child_process.execSync("ls -lah");
// console.debug(output.toString());
// output = child_process.execSync("pwd");
// console.log(output.toString());

pkgDirs.forEach( dir => {
    try {
      const cwd = `${packageFolder}/${dir}`
      output = child_process.execSync("pwd", options = {cwd: cwd});
      console.log("Working dir: ", output.toString());
      output = child_process.execSync("ls -lah", options = {cwd: cwd});
      console.debug(output.toString());

      // Reset dir; git reset HEAD --hard; git clean -f;
      output = child_process.execSync("git reset HEAD --hard; git clean -f; ", options = {cwd: cwd});
      console.debug(output.toString());

      // Create package
      output = child_process.execSync("yarn install; yarn companion-module-build;", options = {cwd: cwd});
      console.debug(output.toString());

      output = child_process.execSync("ls | grep .tgz", options = {cwd: cwd});
      const package_name = output.toString().trim()
      console.debug(package_name);

      const move_cmd = `mv -f ${cwd}/${package_name} ${builtPackageFolder}`

      console.log(move_cmd)
      output = child_process.execSync(move_cmd);

      // tar -xvzf shure-wireless-2.3.1.tgz -C shure-wireless-2.3.1 --strip-components=1
    }
    catch (error)
    {
      console.error(error.message)
    }
  }
)

output = child_process.execSync(`ls ${builtPackageFolder}`);
console.debug(output.toString());
