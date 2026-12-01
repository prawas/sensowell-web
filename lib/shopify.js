// Sends any GraphQL query to Shopify and returns the data
export async function shopifyFetch(query, variables = {}) {
  const res = await fetch(
    `https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2025-10/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": process.env.SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    }
  );
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
}

// Asks for one product by its handle (the URL name, e.g. "forma")
export async function getProduct(handle) {
  const data = await shopifyFetch(
    `query ($handle: String!) {
      product(handle: $handle) {
        title
        priceRange { minVariantPrice { amount currencyCode } }
        featuredImage { url altText }
      }
    }`,
    { handle }
  );
  return data.product;
}