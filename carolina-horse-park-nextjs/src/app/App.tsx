import { RouterProvider } from "react-router";
import { router } from "./routes";

// App entry — Carolina Horse Park
export default function App() {
  return <RouterProvider router={router} />;
}
