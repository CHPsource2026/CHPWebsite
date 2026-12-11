import { GraphQLClient } from "graphql-request";

// Live WordPress GraphQL endpoint. Configurable via env so the CMS host can be
// changed without touching source. Defaults to the production CMS domain.
const endpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ??
  "https://cms.carolinahorsepark.com/graphql";

export const cms = new GraphQLClient(endpoint, {
  headers: {
    "Content-Type": "application/json",
  },
});
