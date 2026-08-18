import { ColorModeContext, useMode } from "./theme";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard";
import AdminManagement from "./scenes/admin-management";
import ContactUs from "./scenes/contact-us";
import Login from "./scenes/login";
import Page404 from "./scenes/page404";
import Page500 from "./scenes/page500";
import ProductManagement from "./scenes/product-management";
import RefundManagement from "./scenes/refund-management";
import Register from "./scenes/register";
import SubAdminManagement from "./scenes/subadmin-management";
import TransactionManagement from "./scenes/transaction-management";
import UserManagement from "./scenes/user-management";
import UserDetails from "./scenes/user-management/UserDetails";
import CreateSubAdmin from "./scenes/subadmin-management/create-sub-admin";
import EditSubadmin from "./scenes/subadmin-management/edit-subadmin";
import ProductDetails from "./scenes/product-management/ProductDetails";
import UserReports from "./scenes/reports/UserReports";
import ProductReports from "./scenes/reports/ProductReports";
import RefundReports from "./scenes/reports/RefundReports";
import TermsCondition from "./scenes/settings/TermsCondition";
import PrivacyPolicy from "./scenes/settings/PrivacyPolicy";
import FAQ from "./scenes/settings/FAQ";
import ManageCategories from "./scenes/product-management/ManageCategories";
import Topbar from "./scenes/global/TopBar";
import SplashScreen from "./scenes/splash-screen";
import BottomBar from "./scenes/global/BottomBar";
import AdminProfile from "./scenes/admin-profile";
import Commission from "./scenes/commission";
import CalculatorScreen from "./scenes/formula";
import Reviews from "./scenes/reviews";

function App() {
  const [theme, colorMode] = useMode();
  const accessToken = localStorage.getItem("accessToken");

  if (!accessToken) {
    return (
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <div className="app">
            <main className="content">
              <Routes>
                {/* <Route path="/splash-screen" element={<SplashScreen />} /> */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/page404" element={<Page404 />} />
                <Route path="/page500" element={<Page500 />} />
                <Route path="*" element={<Login />} />
              </Routes>
            </main>
          </div>
        </ThemeProvider>
      </ColorModeContext.Provider>
    );
  }

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar />
          <main className="content">
            <Topbar />

            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/admin-management" element={<AdminManagement />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route
                path="/product-management"
                element={<ProductManagement />}
              />
              <Route path="/manage-categories" element={<ManageCategories />} />
              <Route path="/product-details/:id" element={<ProductDetails />} />
              <Route path="/refund-management" element={<RefundManagement />} />
              <Route path="/user-reports" element={<UserReports />} />
              <Route path="/product-reports" element={<ProductReports />} />
              <Route path="/refund-reports" element={<RefundReports />} />
              <Route path="/terms-conditions" element={<TermsCondition />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/faq" element={<FAQ />} />

              <Route path="/reviews" element={<Reviews />} />

              <Route
                path="/subadmin-management"
                element={<SubAdminManagement />}
              />
              <Route
                path="/create-subadmin-management"
                element={<CreateSubAdmin />}
              />
              <Route
                path="/edit-subadmin-management/:id"
                element={<EditSubadmin />}
              />
              <Route
                path="/transaction-management"
                element={<TransactionManagement />}
              />
                <Route
                path="/commissions"
                element={<Commission />}
              />
              <Route path="/user-management" element={<UserManagement />} />
              <Route path="/user-details/:id" element={<UserDetails />} />
              <Route path="/admin-profile" element={<AdminProfile />} />
              <Route path="/formula" element={<CalculatorScreen />} />
            </Routes>
            <BottomBar />
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
