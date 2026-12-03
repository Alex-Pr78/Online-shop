import { useContext, useState, useEffect } from "react";
import { Context } from "./index";
import { BrowserRouter } from "react-router-dom";
import { AppRouter, Footer, NavBar, PageContainer, LoadingSpinner } from "./components";
import { observer } from "mobx-react-lite";
import { check } from "./http/userAPI";

const App = observer(() => {
  const [loading, setLoading] = useState(true);
  const {user} = useContext(Context);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      check()
        .then((data) => {
          user.setUser(data);
          user.setIsAuth(true);
        })
        .catch(() => {
          localStorage.removeItem("token");
          user.setIsAuth(false);
        })
        .finally(() => setLoading(false));
    } else {
      user.setIsAuth(false);
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <BrowserRouter>
      <PageContainer>
        <NavBar />
        <AppRouter />
        <Footer />
      </PageContainer>
    </BrowserRouter>
  );
});

export default App;
