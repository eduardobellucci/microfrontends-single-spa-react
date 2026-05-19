import React, { Suspense } from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";

const About =React.lazy( ()=>import("../Pages/About"))
const Contact =React.lazy(()=> import("../Pages/Contact"))
const Home =React.lazy( ()=>import("../Pages/Home"))

const Routes = () => (
  <Suspense fallback={<h1>Carrregando..</h1>}>
  <BrowserRouter basename="/lazy">
    <Switch>
      <Route path="/" exact component={Home} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
    </Switch>
  </BrowserRouter>
  </Suspense>
);

export default Routes;