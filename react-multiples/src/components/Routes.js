import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";

import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Home from "../Pages/Home";

const Routes = () => (
  <BrowserRouter basename="/multiples">
    <Switch>
      <Route path="/" exact component={Home} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
    </Switch>
  </BrowserRouter>
);

export default Routes;