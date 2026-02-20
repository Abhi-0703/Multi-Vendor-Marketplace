import { stripe } from "../config/stripe.js";
import { ENV } from "../config/env.js";

export const createStripeSession = async (order) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: order.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.product.name
        },
        unit_amount: item.price * 100
      },
      quantity: item.quantity
    })),
    mode: "payment",
    success_url: `${ENV.CLIENT_URL}/success`,
    cancel_url: `${ENV.CLIENT_URL}/cancel`
  });

  return session;
};