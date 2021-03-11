# Helloware Group Rocket
> HelloWare Group Rocket allows you to get new Facebook group member information.

![Image Here]()

## Tech Used
```
* Webpack           : * Firebase
* Vue               : * Sass
* Bulma             : * Eslint
```
## Installation
First, lets clone the repo
```bash
$ git clone git@github.com:Helloware-io/group-rocket.git
```
Install the dependencies.
```bash
$ cd group-rocket
$ npm install
```

Now, let's build and zip it
```bash
$ npm run start:prod
$ npm run zip
```

## Folder Structure
* Public    : Public assets
* scripts   : Node scripts for compiling and zipping
* src       : Src code of extension

### Src Folder Extended
``` bash
├── components  : Vue Componets
├── config      : app config
├── content     : content scripts
│── services    : services like database
├── popup       : popup
├── options     : options page
├── background.js
├── manifest.json
