import { Route } from "react-router-dom";
import ProductPowerPage from "./ProductPowerPage";
import ProductLightingPage from "./ProductLightingPage";
import ProductComingSoon from "./ProductComingSoon";

const productRoutes = (
  <>
    <Route
      path="/products/energy-generation"
      element={<ProductComingSoon title="Energy Generation" />}
    />
    <Route path="/products/power" element={<ProductPowerPage />} />
    <Route path="/products/lighting" element={<ProductLightingPage />} />
    <Route
      path="/products/automation"
      element={<ProductComingSoon title="Automation" />}
    />
  </>
);

export default productRoutes;