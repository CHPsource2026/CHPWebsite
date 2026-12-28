import { GraphQLClient } from "graphql-request";

export function graphqlEndpoint() {
  return (
    process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ??
    process.env.GRAPHQL_ENDPOINT ??
    "https://cms.carolinahorsepark.com/graphql"
  );
}

export const cms = new GraphQLClient(graphqlEndpoint(), {
  headers: {
    "Content-Type": "application/json",
  },
});
