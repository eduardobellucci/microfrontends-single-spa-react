import React from "react";
import ReactDOMClient from "react-dom/client";
import singleSpaReact from "single-spa-react";
import App from "./app.js";

const lifecycles = singleSpaReact({
  React,
  ReactDOMClient,
  rootComponent: App, //primeiro componente a ser renderizado no DOOM 
  
});

export const { bootstrap, mount, unmount } = lifecycles;
