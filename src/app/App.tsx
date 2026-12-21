import React, { Suspense, lazy, useEffect, useState } from "react";
import { Route, Switch, useLocation } from "react-router-dom";
import { Alert, Snackbar } from "@mui/material";
import { CartItem } from "../lib/types/search";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import AuthenticationModal from "./components/auth";
import BackToTop from "./components/backToTop";
import PageLoader from "./components/pageLoader";
import useBasket from "./hooks/useBasket";
import { useGlobals } from "./hooks/useGlobals";
import MemberService from "./services/MemberService";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../lib/sweetAlert";
import { Messages } from "../lib/config";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

// har bir sahifa kerak bo'lganda alohida yuklanadi
const HomePage = lazy(() => import("./screens/homePage"));
const ProductsPage = lazy(() => import("./screens/productsPage"));
const OrdersPage = lazy(() => import("./screens/ordersPage"));
const UserPage = lazy(() => import("./screens/userPage"));
const HelpPage = lazy(() => import("./screens/helpPage"));
const NotFound = lazy(() => import("./screens/notFound"));

function App() {
  const location = useLocation();
  const { authMember, setAuthMember } = useGlobals();
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = useBasket();
  const [signupOpen, setSignupOpen] = useState<boolean>(false);
  const [loginOpen, setLoginOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [addedName, setAddedName] = useState<string>("");

  useEffect(() => {
    if (!authMember) return;
    // cookie eskirgan bo'lsa localStorage dagi member ham o'chiriladi
    const member = new MemberService();
    member
      .getMemberDetail()
      .then((data) => setAuthMember(data))
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem("memberData");
          setAuthMember(null);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  /** HANDLERS **/
  const addToCartHandler = (item: CartItem) => {
    onAdd(item);
    setAddedName(`${item.quantity} x ${item.name}`);
  };

  const handleSignupClose = () => setSignupOpen(false);
  const handleLoginClose = () => setLoginOpen(false);

  const handleLogoutClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleCloseLogout = () => setAnchorEl(null);

  const handleLogoutRequest = async () => {
    try {
      const member = new MemberService();
      await member.logout();
      await sweetTopSuccessAlert("Logged out", 700);
      setAuthMember(null);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(Messages.error1).then();
    }
  };

  return (
    <>
      {location.pathname === "/" ? (
        <HomeNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          setSignupOpen={setSignupOpen}
          setLoginOpen={setLoginOpen}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
      ) : (
        <OtherNavbar
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
          setSignupOpen={setSignupOpen}
          setLoginOpen={setLoginOpen}
          anchorEl={anchorEl}
          handleLogoutClick={handleLogoutClick}
          handleCloseLogout={handleCloseLogout}
          handleLogoutRequest={handleLogoutRequest}
        />
      )}
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/products">
            <ProductsPage onAdd={addToCartHandler} />
          </Route>
          <Route path="/orders">
            <OrdersPage />
          </Route>
          <Route path="/member-page">
            <UserPage />
          </Route>
          <Route path="/help">
            <HelpPage />
          </Route>
          <Route exact path="/">
            <HomePage onAdd={addToCartHandler} />
          </Route>
          <Route path="*">
            <NotFound />
          </Route>
        </Switch>
      </Suspense>
      <Footer />
      <BackToTop />
      <Snackbar
        open={addedName !== ""}
        autoHideDuration={2200}
        onClose={() => setAddedName("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setAddedName("")}
          sx={{ borderRadius: "12px" }}
        >
          Added to cart: {addedName}
        </Alert>
      </Snackbar>
      <AuthenticationModal
        signupOpen={signupOpen}
        loginOpen={loginOpen}
        handleSignupClose={handleSignupClose}
        handleLoginClose={handleLoginClose}
      />
    </>
  );
}

export default App;
