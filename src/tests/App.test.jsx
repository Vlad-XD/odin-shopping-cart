import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";

import App from "../App.jsx";
import Error from "../pages/Error/Error.jsx";
import Home from "../pages/Home/Home.jsx";
import Shop from "../pages/Shop/Shop.jsx";
import Cart from "../pages/Cart/Cart.jsx";

// helper function to render app while simulating routing in memory
function renderApp(initialEntries = ["/"]) {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        element: <App />,
        errorElement: <Error />,
        children: [
          { index: true, element: <Home /> },
          { path: "shop", element: <Shop /> },
          { path: "cart", element: <Cart /> },
        ],
      },
    ],
    { initialEntries },
  );
  render(<RouterProvider router={router} />);
  return router;
}

it("shop page renders items correctly", async () => {
  // start at home page
  renderApp();

  // navigate to shop
  await userEvent.click(screen.getByRole("link", { name: /shop/i }));

  // find products
  const addToCartBtns = await screen.findAllByRole("button", {
    name: /add to cart/i,
  });

  // verify products have been rendered
  expect(addToCartBtns.length).toBeGreaterThan(0);
});

it("add to cart buttons work", async () => {
  // start directly on the shop page
  renderApp(["/shop"]);

  // find "add to cart" buttons for each product
  const addToCartBtns = await screen.findAllByRole("button", {
    name: /add to cart/i,
  });

  // click all products
  for (const button of addToCartBtns) {
    await userEvent.click(button);
  }

  // the cart icon should update to reflect number of products clicked
  const cartLink = screen.getByRole("link", { name: /cart link/i });
  const cartCountIcon = cartLink.querySelector("span");
  expect(cartCountIcon).toHaveTextContent(`${addToCartBtns.length}`);
});

it("user can properly navigate to the cart page", async () => {
  // start directly on the shop page
  renderApp(["/shop"]);

  // add an item to the cart 
  const addToCartBtns = await screen.findAllByRole("button", {
    name: /add to cart/i,
  });

  await userEvent.click(addToCartBtns[0]);

  // click the cart icon
  const cartLink = screen.getByRole("link", { name: /cart link/i });
  await userEvent.click(cartLink);

  // verify page appears
  const cartHeading = screen.getByRole("heading", { name: /shopping cart/i });
  expect(cartHeading).toBeInTheDocument();

});

it("user can edit product quantity while in cart page", async () => {

  // start directly on the shop page
  renderApp(["/shop"]);

  // add an item to the cart 
  const addToCartBtns = await screen.findAllByRole("button", {
    name: /add to cart/i,
  });

  await userEvent.click(addToCartBtns[0]);

  // click the cart icon to go to cart page
  const cartLink = screen.getByRole("link", { name: /cart link/i });
  await userEvent.click(cartLink);

  // find quantity input
  const qtyInput = await screen.findByRole("spinbutton");

  // verify a valid input updates the quantity
  await userEvent.clear(qtyInput);
  await userEvent.type(qtyInput, "7");
  await userEvent.tab(); // trigger blur
  expect(qtyInput).toHaveValue(7);

  // verify an invalid input is defaulted to a quanitity of 1
  await userEvent.clear(qtyInput);
  await userEvent.type(qtyInput, "INVALID TEXT");
  await userEvent.tab(); // trigger blur
  expect(qtyInput).toHaveValue(1);

  // verify an input below 0 is defaulted to a quanitity of 1
  await userEvent.clear(qtyInput);
  await userEvent.type(qtyInput, "7"); // update quantity first
  await userEvent.tab(); // trigger blur
  await userEvent.clear(qtyInput);
  await userEvent.type(qtyInput, "-1");
  await userEvent.tab(); // trigger blur
  expect(qtyInput).toHaveValue(1);

  // verify an input above maximum value (10) is defaulted to the max quantity
  await userEvent.clear(qtyInput);
  await userEvent.type(qtyInput, "11");
  await userEvent.tab(); // trigger blur
  expect(qtyInput).toHaveValue(10);

});

it("user can remove products while in cart page", async () => {

  // start directly on the shop page
  renderApp(["/shop"]);

  // add two items to the cart 
  const addToCartBtns = await screen.findAllByRole("button", {
    name: /add to cart/i,
  });

  await userEvent.click(addToCartBtns[0]);
  await userEvent.click(addToCartBtns[1]);

  // click the cart icon to go to cart page
  const cartLink = screen.getByRole("link", { name: /cart link/i });
  await userEvent.click(cartLink);

  // verify items have been added to cart
  let qtyInputs = await screen.findAllByRole("spinbutton");
  expect(qtyInputs.length).toBe(2);

  // verify item can be removed by setting quantity to 0
  await userEvent.clear(qtyInputs[0]);
  await userEvent.type(qtyInputs[0], "0");
  await userEvent.tab(); // trigger blur
  qtyInputs = await screen.findAllByRole("spinbutton"); // look for inputs again
  expect(qtyInputs.length).toBe(1);

  // verify an item can be removed by clicking removed button
  const removalBtn = screen.getByRole("button", { name: /remove/i });
  await userEvent.click(removalBtn);
  expect(screen.queryByRole("spinbutton")).not.toBeInTheDocument();

});

it("cart total updates correctly when quantities change", async () => {

  // start directly on the shop page
  renderApp(["/shop"]);

  // add two items to the cart 
  const addToCartBtns = await screen.findAllByRole("button", {
    name: /add to cart/i,
  });

  await userEvent.click(addToCartBtns[0]);
  await userEvent.click(addToCartBtns[1]);

  // click the cart icon to go to cart page
  const cartLink = screen.getByRole("link", { name: /cart link/i });
  await userEvent.click(cartLink);

  // optain cost values from elements in cart page
  let prices = screen.getAllByText(/^\$\d+\.\d{2}$/);
  let values = prices.map((el) => Number(el.textContent.replace("$", "")));

  // verify subtotal is correct
  expect(values[0]+values[1]).toBeCloseTo(values[2]);

  // verify total is correct
  expect(values[2]+values[3]+values[4]).toBeCloseTo(values[5]);

  // update quantities
  let qtyInputs = await screen.findAllByRole("spinbutton");
  for (const input of qtyInputs) {
    await userEvent.clear(input);
    await userEvent.type(input, "5");
    await userEvent.tab(); // trigger blur
  }

  // optain cost values from elements in cart page
  prices = screen.getAllByText(/^\$\d+\.\d{2}$/);
  values = prices.map((el) => Number(el.textContent.replace("$", "")));
  console.log(values);

  // verify subtotal is correct
  expect(values[0]+values[1]).toBeCloseTo(values[2]);

  // verify total is correct
  expect(values[2]+values[3]+values[4]).toBeCloseTo(values[5]);

});