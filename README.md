# Bingo

A small bingo game created using React. Click "PLAY" to release the balls!

![Screenshot of the app](./screenshot.png)

## Development

Getting started with development is fairly straight forward:

### Prerequisites

You will need `git` installed locally to clone this repository.

You will need `Node >= 18` installed on your machine. If you don't have Node
installed [nvm](https://github.com/creationix/nvm) is an excellent version
manager for node.

### Running the app

To run a local version of the app, checkout this repo and `cd` into the `bingo`
directory. Install the app dependencies with:
```
npm install
```

Once the above is finished, start the dev server with:
```
npm run dev
```

You should now be able to access the app on [http://localhost:3000](http://localhost:3000)

### Running the tests

Run the tests with the following command (note: make sure you've run `npm install` first):

```
npm test
```

This will run all tests once and exit.

## Details about the libraries used

This app is build with [React](https://reactjs.org/) - a Javascript library
focused on creating reusable components.

[Vite](https://vite.dev/) is used as the build tool and dev server.

Tests are written with [Vitest](https://vitest.dev/) and
[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/).

## Code structure

React is fairly flexible in terms of file structure - you can place components
and tests whereever you want within the `src` directory. As such, it makes
sense to have a structure in mind to avoid things getting in a mess later!

The main entrypoint of the app is `src/index.jsx`. This loads the root `App`
component which is imported from `src/App.jsx`.

The components which make up the app (tickets, game screens etc) are found in
the `src/components` directory. If a component has it's own stylesheet, it can
be found in `src/components/styles`. The stylesheet will have the same name as
the component, i.e. the ticket component:

```
src/components/Ticket.jsx
```
has a stylesheet in:
```
src/components/styles/Ticket.css
```

Constants are found in `src/constants`.

Tests are available in `src/tests`, although bear in mind that any file with a
pattern matching `<name>.test.jsx` will be detected by Vitest.

## Building for production

Run the following to build the React application assets in a minified, production
ready bundle:

```
npm run build
```

Assuming everything builds successfully you will have a `dist` directory
containing all the static assets of the app, ready to deploy!

*Note:* The `dist` directory will not, and _should not_, show up in version
control. It is ignored by default in `.gitignore`, as it should be freshly built
every time.

You can preview the production build locally with:

```
npm run preview
```

The production build should now be running on [http://localhost:4173](http://localhost:4173)

