import { GraphQLClient } from "graphql-request";

const endpoint =
  import.meta.env.VITE_GRAPHQL_ENDPOINT ?? "https://cms.carolinahorsepark.com/graphql";

export const cms = new GraphQLClient(endpoint, {
  headers: {
    "Content-Type": "application/json",
  },
});
