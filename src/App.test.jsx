
import { screen, render } from "@testing-library/react";
import App from "./App";

/* const render = require("@testing-library/react");
const App = require("./App.jsx"); */


describe("Comsponente APP", () => {
  test("Renderizado inicial de APP", () => {
    render(<App/>);

    expect(screen.getByText("Contador: 0")).toBeInTheDocument();
  });
});
