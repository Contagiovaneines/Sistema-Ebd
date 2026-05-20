import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { applyBranding } from "./lib/config";

applyBranding();

export default function App() {
  return <RouterProvider router={router} />;
}
