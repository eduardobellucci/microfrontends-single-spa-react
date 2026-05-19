import { registerApplication, start } from "single-spa";

registerApplication({
  name: "@mc/react-single",
  app: () =>
    import(
      "http://localhost:8080/mc-react-single.js"
    ),
  activeWhen: (location) => location.pathname === "/single",
});

registerApplication({
  name: "@mc/react-multiples",
  app: () =>
    import(
      "http://localhost:8080/mc-react-multiples.js"
    ),
  activeWhen: ['/multiples']
});

registerApplication({
  name: "@mc/react-route",
  app: () =>
    import(
      "http://localhost:8080/mc-react-route.js"
    ),
  activeWhen: (location) => location.pathname === "/route",
});

registerApplication({
  name: "@mc/react-lazy",
  app: () =>
    import(
      "http://localhost:8082/mc-react-lazy.js"
    ),
  activeWhen: ['/lazy']
});

registerApplication({
  name: "@mc/react-header",
  app: () =>
    import(
      "http://localhost:8700/mc-react-header.js"
    ),
 activeWhen: ['/']
});
start({
  urlRerouteOnly: true,
});