import { useState } from "react";
//import "./App.css";
import { AppCounter } from "./components/AppCounter";
import DetailsCard from "./components/DetailsCard";
import Footer from "./components/Footer";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import ZodForm from "./components/ZodForm";
function App() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [textValue, setTextValue] = useState("");
  const [isLogin, setLogin] = useState(false);

  const userDetail = [
    {
      id: "1",
      name: "Ram",
      age: 23,
      email: "ram@gmail.com",
      city: "Ayodhya",
      role: "Developer",
      isActive: true,
    },
    {
      id: "2",
      name: "Sita",
      age: 26,
      email: "sita@gmail.com",
      city: "Mithila",
      role: "Designer",
      isActive: true,
    },
    {
      id: "3",
      name: "Lakshman",
      age: 24,
      email: "lakshman@gmail.com",
      city: "Ayodhya",
      role: "Tester",
      isActive: false,
    },
    {
      id: "4",
      name: "Hanuman",
      age: 28,
      email: "hanuman@gmail.com",
      city: "Kishkindha",
      role: "DevOps",
      isActive: true,
    },
    {
      id: "5",
      name: "Bharat",
      age: 25,
      email: "bharat@gmail.com",
      city: "Ayodhya",
      role: "Manager",
      isActive: false,
    },
  ];

  const [userData, setUserData] = useState(userDetail);
  //console.log(count, isVisible);
  const handleLogin = () => {
    setLogin(!isLogin);
  };
  const handleIncrease = () => {
    setCount((count) => count + 1);
    setIsVisible(true);
  };

  const handleDecrease = () => {
    if (count == 0) {
      setIsVisible(false);
      return;
    }
    setCount((count) => count - 1);
    setIsVisible(true);
  };

  const handleDelete = (id) => {
    const filterUser = userData.filter((user) => {
      return user.id != id;
    });

    setUserData(filterUser);
  };

  return (
    <>
      <ZodForm></ZodForm>
      {/* <UserForm></UserForm> */}

      {/* <Header loginToggle={handleLogin} isLogin={isLogin}></Header>
      <hr></hr>
      {isVisible ? (
        <input placeholder="Counter" value={count}></input>
      ) : (
        <p>Count Value will be shown here..</p>
      )}
      <AppCounter onIncrement={handleIncrease} onDecrement={handleDecrease} />
      <hr></hr>
      <input
        type="text"
        placeholder="Text"
        onChange={(e) => setTextValue(e.target.value)}
      ></input>
      <p>{textValue}</p>
      <hr />

      {isLogin && (
        <>
          <h2>Welcom User!</h2>
          {userData.length > 0 ? (
            userData.map((user) => (
              <DetailsCard
                key={user.id}
                user={user}
                deleteData={handleDelete}
              ></DetailsCard>
            ))
          ) : (
            <p>No data found</p>
          )}
        </>
      )}

      <Footer></Footer> */}
    </>
  );
}

export default App;
